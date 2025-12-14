
import os
import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
from google.genai import types

# Configure API Key
os.environ["GEMINI_API_KEY"] = "AIzaSyDAgohb3gIoV8vnNI-eZxtiSlEPlTjD0BI"
KNOWLEDGE_MAP_FILE = "server/knowledge_map.json"

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    history: list[dict] = []

def get_knowledge_context():
    try:
        with open(KNOWLEDGE_MAP_FILE, "r") as f:
            data = json.load(f)
            # Return list of file URIs
            return [item["name"] for item in data.values()]
    except Exception:
        return []

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    client = genai.Client(http_options={'api_version': 'v1alpha'})
    
    # Get file references
    file_names = get_knowledge_context()
    
    # Construct contents with file references
    # We will pass the files first as context, then the user query
    contents = []
    
    # Add files to context
    for file_name in file_names:
         # Create a file object reference (not re-uploading)
         # In v1alpha/beta SDK, we can pass the file name/uri string directly or types.Part
         # Let's try passing types.Content or just the file retrieval
         
         # Per SDK, we can just pass the retrieval result or a properly formatted Part
         # Retrieving the file metadata to ensure validity
         try:
             file_obj = client.files.get(name=file_name)
             # Use Part.from_uri which is the standard way for v1alpha/beta SDK
             part = types.Part.from_uri(
                 file_uri=file_obj.uri,
                 mime_type=file_obj.mime_type
             )
             contents.append(part)
         except Exception as e:
             print(f"Skipping file {file_name}: {e}")

    # Add conversation history? For now let's just do single turn + context
    # or append history if needed. But for RAG, the context is the files.
    
    contents.append(request.message)

    try:
        response = client.models.generate_content(
            model="gemini-2.0-flash-exp", # Using 2.0 Flash as requested/implied for performance
            contents=contents,
            config=types.GenerateContentConfig(
                temperature=0.3, # Low temp for factual responses
                system_instruction="""
                You are a legal assistant for the 'State v. Vega' case. 
                You have access to the case files (Medical records, Defense analysis, etc).
                Answer the user's question based strictly on the provided documents.
                Cite the specific document name if possible when stating facts.
                If the answer is not in the documents, state that you don't know based on the available evidence.
                Keep answers concise and professional.
                """
            )
        )
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3000)

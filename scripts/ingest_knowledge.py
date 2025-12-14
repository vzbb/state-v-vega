
import os
import glob
import json
import sys
from google import genai
from google.genai import types

# Configure API Key
os.environ["GEMINI_API_KEY"] = "AIzaSyDAgohb3gIoV8vnNI-eZxtiSlEPlTjD0BI"

KNOWLEDGE_DIR = "knowledge"
MAPPING_FILE = "server/knowledge_map.json"

def ingest_knowledge():
    client = genai.Client(http_options={'api_version': 'v1alpha'})
    
    # Ensure server dir exists
    os.makedirs(os.path.dirname(MAPPING_FILE), exist_ok=True)
    
    # Get all PDFs
    pdf_files = glob.glob(os.path.join(KNOWLEDGE_DIR, "*.pdf"))
    if not pdf_files:
        print("No PDFs found in knowledge directory.")
        return

    knowledge_map = {}
    
    print(f"Found {len(pdf_files)} documents to ingest.")
    
    for file_path in pdf_files:
        filename = os.path.basename(file_path)
        print(f"Uploading {filename}...")
        
        try:
            with open(file_path, "rb") as f:
                file_ref = client.files.upload(file=f, config=dict(mime_type='application/pdf'))
            
            print(f"  Uploaded as: {file_ref.name}")
            knowledge_map[filename] = {
                "name": file_ref.name,
                "uri": file_ref.uri,  # Storing URI might be useful
                "display_name": filename
            }
        except Exception as e:
            print(f"  Failed to upload {filename}: {e}")

    # Save mapping
    with open(MAPPING_FILE, "w") as f:
        json.dump(knowledge_map, f, indent=2)
    
    print(f"\nIngestion complete. Mapping saved to {MAPPING_FILE}")

if __name__ == "__main__":
    ingest_knowledge()

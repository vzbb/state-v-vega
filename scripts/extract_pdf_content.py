
import os
import sys
import json
import time
from google import genai
from google.genai import types

# Configure API Key
os.environ["GEMINI_API_KEY"] = "AIzaSyDAgohb3gIoV8vnNI-eZxtiSlEPlTjD0BI"

def extract_content(file_path, extraction_type):
    client = genai.Client(http_options={'api_version': 'v1alpha'})
    
    # Upload file
    sys.stderr.write(f"Uploading {file_path}...\n")
    try:
        # For GenAI SDK, we often upload the file first
        with open(file_path, "rb") as f:
            file_ref = client.files.upload(file=f, config=dict(mime_type='application/pdf'))
        
        sys.stderr.write(f"File uploaded: {file_ref.name}\n")
        
        # Wait for processing if needed (usually fast for small PDFs)
        while file_ref.state.name == "PROCESSING":
            sys.stderr.write("Processing file...\n")
            time.sleep(2)
            file_ref = client.files.get(name=file_ref.name)
            
        if file_ref.state.name == "FAILED":
            raise Exception("File processing failed")
            
    except Exception as e:
        sys.stderr.write(f"Error uploading file: {e}\n")
        return

    # Define prompts based on type
    if extraction_type == "timeline":
        prompt = """
        Analyze this document and extract a strictly chronological timeline of events.
        Output a JSON List of objects.
        Each object must have:
        - "date": ISO 8601 date string (YYYY-MM-DD) or "YYYY-MM" if day unknown.
        - "title": Short, headline-style title.
        - "summary": 1-2 sentence description.
        - "category": One of ["Medical", "Incident", "Police", "Prosecution", "Defense", "Probation", "ExternalHarm"].
        - "tags": Array of short strings (e.g., ["Duress", "Hospital"]).
        
        Ensure the output is pure JSON. No markdown fencing.
        """
    elif extraction_type == "medical":
        prompt = """
        Analyze this document for all medical information.
        Output a JSON object with keys:
        - "conditions": List of diagnoses/conditions.
        - "events": List of medical incidents (date, description).
        - "neglect": List of instances where medical care was denied or delayed.
        
        Ensure the output is pure JSON. No markdown fencing.
        """
    elif extraction_type == "injustice":
        prompt = """
        Analyze this document for evidence of systemic injustice, legal misconduct, or procedural failures.
        Output a JSON List of objects.
        Each object must have:
        - "title": Short title of the issue.
        - "description": Detailed explanation.
        - "type": One of ["Police Misconduct", "Prosecutorial Misconduct", "Defense Failure", "Systemic Issue"].
        - "severity": "High" or "Critical".
        
        Ensure the output is pure JSON. No markdown fencing.
        """
    else:
        sys.stderr.write("Unknown extraction type\n")
        return

    sys.stderr.write(f"Generating {extraction_type} analysis...\n")
    
    response = client.models.generate_content(
        model="gemini-2.0-flash-exp",
        contents=[file_ref, prompt],
        config=types.GenerateContentConfig(
            response_mime_type="application/json"
        )
    )
    
    # helper to clean markdown fencing if present despite prompt
    text = response.text.strip()
    if text.startswith("```json"):
        text = text[7:-3].strip()
    elif text.startswith("```"):
        text = text[3:-3].strip()
        
    print(text)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python extract_pdf_content.py <file_path> <type>")
        sys.exit(1)
        
    extract_content(sys.argv[1], sys.argv[2])


import json
import uuid
import os

TIME_RAW = "web/src/data/generated/timeline_raw.json"
INJU_RAW = "web/src/data/generated/injustice_raw.json"
TIME_OUT = "web/src/data/timeline.ts"
INJU_OUT = "web/src/data/injustice.ts"

VALID_CATEGORIES = [
    "Medical", "Incident", "Police", "Prosecution", "Defense", "Probation", "ExternalHarm"
]

def load_json(path):
    try:
        with open(path, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"File not found: {path}")
        return []
    except json.JSONDecodeError:
        print(f"Invalid JSON in: {path}")
        return []

def safe_category(cat):
    if cat in VALID_CATEGORIES:
        return cat
    return "Incident"

def process_timeline():
    data = load_json(TIME_RAW)
    ts_events = []
    
    for item in data:
        event = {
            "id": str(uuid.uuid4())[:8],
            "date": item.get("date", "2024-01-01"),
            "title": item.get("title", "Untitled Event"),
            "category": safe_category(item.get("category")),
            "summary": item.get("summary", ""),
            "tags": item.get("tags", []),
            "relatedDocumentIds": []
        }
        ts_events.append(event)
        
    # Write TS file
    content = "import { TimelineEvent } from '../types/schema';\n\n"
    content += "export const timelineData: TimelineEvent[] = " + json.dumps(ts_events, indent=2) + ";"
    
    with open(TIME_OUT, 'w') as f:
        f.write(content)
    print(f"Wrote {len(ts_events)} events to {TIME_OUT}")

def process_injustice():
    data = load_json(INJU_RAW)
    issues = []
    
    for item in data:
        issue = {
            "id": str(uuid.uuid4())[:8],
            "title": item.get("title", "Untitled Issue"),
            "claim": item.get("description", ""),
            "legalRelevance": item.get("type", "Systemic Issue"),
            "impactSummary": f"Severity: {item.get('severity', 'High')}",
            "relatedDocumentIds": [],
            "relatedTimelineEventIds": []
        }
        issues.append(issue)
        
    content = "import { InjusticeIssue } from '../types/schema';\n\n"
    content += "export const injusticeData: InjusticeIssue[] = " + json.dumps(issues, indent=2) + ";"
    
    with open(INJU_OUT, 'w') as f:
        f.write(content)
    print(f"Wrote {len(issues)} issues to {INJU_OUT}")

def process_medical():
    data = load_json("web/src/data/generated/medical_raw.json")
    
    # Ensure structure
    clean_data = {
        "conditions": data.get("conditions", []),
        "events": data.get("events", []),
        "neglect": data.get("neglect", [])
    }
    
    content = "import { MedicalData } from '../types/schema';\n\n"
    content += "export const medicalData: MedicalData = " + json.dumps(clean_data, indent=2) + ";"
    
    with open("web/src/data/medical.ts", 'w') as f:
        f.write(content)
    print(f"Wrote medical data to web/src/data/medical.ts")

if __name__ == "__main__":
    process_timeline()
    process_injustice()
    process_medical()

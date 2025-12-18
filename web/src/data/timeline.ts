import type { TimelineEvent } from '../types/schema';

export const timelineEvents: TimelineEvent[] = [
  {
    "id": "med-1",
    "date": "1998",
    "title": "Implantation of Repiphysis Device",
    "category": "Medical",
    "summary": "Mr. Vega is implanted with the experimental Phenix/Repiphysis expandable endoprosthesis during childhood to treat bone cancer. This device later becomes the source of catastrophic failure and medical necessity.",
    "tags": ["Medical", "Cancer", "Implant"],
    "relatedDocumentIds": ["doc-2"]
  },
  {
    "id": "med-2",
    "date": "2001-2010",
    "title": "Escalating Surgical Interventions",
    "category": "Medical",
    "summary": "Beginning in 2001, Vega undergoes dozens of major surgeries to address device failures and complications, necessitating high-dose opioid therapy for survival.",
    "tags": ["Medical", "Surgery", "Opioids"],
    "relatedDocumentIds": ["doc-2"]
  },
  {
    "id": "med-3",
    "date": "2011",
    "title": "Complex Medical Reconstruction",
    "category": "Medical",
    "summary": "Significant and complex medical interventions occur, further entrenching the need for specialized pain management and care.",
    "tags": ["Medical", "Surgery"],
    "relatedDocumentIds": ["doc-2"]
  },
  {
    "id": "a9fab6eb",
    "date": "2024-03-15",
    "title": "The Genesis: Incident & Misidentification",
    "category": "Police",
    "summary": "Christopher Foster provides a false identity ('Ed Becker'), leading law enforcement to mistakenly identify him. Foster ejects Vega's walker ('psychological warfare'). Vega enters a 'freeze/fawn' trauma response.",
    "tags": [
      "Misidentification",
      "Foster",
      "Trauma Response"
    ],
    "relatedDocumentIds": ["doc-1"]
  },
  {
    "id": "c87d6638",
    "date": "2024-03-15",
    "title": "Vega Incident: Walker Ejected",
    "category": "Incident",
    "summary": "Vega has his walker violently ejected from the vehicle by Foster. Foster states: 'If I can't run, then neither will you.'",
    "tags": [
      "Duress",
      "Walker Ejection",
      "Foster"
    ],
    "relatedDocumentIds": ["doc-1"]
  },
  {
    "id": "5f564a5c",
    "date": "2024-03-15",
    "title": "Foster Released as 'Ed Becker'",
    "category": "Police",
    "summary": "Foster is released from the hospital under the false identity of 'Ed Becker,' despite BOLOs and viral evidence. This failure sets the stage for the Percival tragedy.",
    "tags": [
      "Misidentification",
      "Release",
      "Failure"
    ],
    "relatedDocumentIds": ["doc-1"]
  },
  {
    "id": "allen-1",
    "date": "2024-03-16",
    "title": "Danielle Allen's Suspicious Extraction",
    "category": "Police",
    "summary": "Danielle Allen is released unescorted under irregular circumstances involving an off-duty officer from another jurisdiction, suggesting a 'coordinated extraction' or informant protection.",
    "tags": ["Allen", "Suspicious", "Informant?"],
    "relatedDocumentIds": ["doc-1"]
  },
  {
    "id": "f078b843",
    "date": "2024-04-20",
    "title": "The Percival Echo: Stacy Percival's Death",
    "category": "ExternalHarm",
    "summary": "Foster, free due to the March 15 misidentification, causes the overdose death of Stacy Percival. This tragic outcome creates institutional pressure to scapegoat Vega.",
    "tags": [
      "The Percival Echo",
      "Death",
      "Foster"
    ],
    "relatedDocumentIds": ["doc-1", "doc-5"]
  },
  {
    "id": "65704b21",
    "date": "2024-05-24",
    "title": "Foster Initiates Police Pursuits",
    "category": "Police",
    "summary": "Foster initiates further police pursuits, highlighting his continued criminal activity after his release. This occurs until Foster is apprehended.",
    "tags": [
      "Police Pursuit",
      "Foster"
    ],
    "relatedDocumentIds": []
  },
  {
    "id": "ef2cbedb",
    "date": "2024-05-29",
    "title": "Foster Apprehended",
    "category": "Police",
    "summary": "Foster is apprehended by police.",
    "tags": [
      "Apprehended",
      "Foster"
    ],
    "relatedDocumentIds": []
  },
  {
    "id": "479b5604",
    "date": "2024",
    "title": "Foster Sentenced in Lake County",
    "category": "Prosecution",
    "summary": "Foster is sentenced in Lake County for ~11 years for prior charges.",
    "tags": [
      "Sentenced",
      "Foster"
    ],
    "relatedDocumentIds": []
  },
  {
    "id": "f332d2a0",
    "date": "2025-03",
    "title": "Foster Sentenced in Ashtabula County",
    "category": "Prosecution",
    "summary": "Foster is sentenced in Ashtabula County for ~6 years for eluding charges, but NOT for the March 15 incident.",
    "tags": [
      "Sentenced",
      "Foster"
    ],
    "relatedDocumentIds": []
  },
  {
    "id": "45436ee9",
    "date": "2025-04",
    "title": "Chief Colby Suspended",
    "category": "Police",
    "summary": "Conneaut Police Department Chief Colby is suspended due to systemic failures surrounding the misidentification incident.",
    "tags": [
      "Suspension",
      "Systemic Failure",
      "Colby"
    ],
    "relatedDocumentIds": ["doc-1"]
  },
  {
    "id": "8f7992cb",
    "date": "2025-04",
    "title": "Vega Faces Felony Trial",
    "category": "Prosecution",
    "summary": "Foster was released, Allen went uncharged, yet Vega faces felony trial. Defense argues this is a 'cover-up' prosecution.",
    "tags": [
      "Selective Prosecution",
      "Vega"
    ],
    "relatedDocumentIds": ["doc-1", "doc-5"]
  },
  {
    "id": "legal-1",
    "date": "2025-09-01",
    "title": "Vega Prepares Defense Packet (Exhibit A)",
    "category": "Defense",
    "summary": "Vega personally drafts 13 critical motions asserting duress and misidentification. Douglas (counsel) calls them 'garbage', refuses to file them, and issues a 'prison or not' ultimatum.",
    "tags": ["Motions", "Pro Se Draft", "Counsel Failure", "Coercion"],
    "relatedDocumentIds": ["doc-8"]
  },
  {
    "id": "legal-sentencing",
    "date": "2025-10-15",
    "title": "Coerced Plea Hearing",
    "category": "Prosecution",
    "summary": "Vega accepts the plea under extreme duress. The Judge halts proceedings to explicitly note Vega's visible emotional distress 'outside and inside the courtroom' for the record.",
    "tags": ["Sentencing", "Plea", "Judicial Note", "Coercion"],
    "relatedDocumentIds": []
  },
  {
    "id": "legal-2",
    "date": "2025-11-14",
    "title": "Motion to Withdraw Plea",
    "category": "Defense",
    "summary": "Vega files Pro Se motion to withdraw plea, citing ineffective assistance of counsel and coercion.",
    "tags": ["Motion", "Withdrawal", "Pro Se"],
    "relatedDocumentIds": ["doc-7"]
  }
];
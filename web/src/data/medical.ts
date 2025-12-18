import type { MedicalData } from '../types/schema';

export const medicalData: MedicalData = {
  currentConditions: [
    "History of Osteosarcoma (Right Proximal Tibia Resection)",
    "Significant Surgical History (Repiphysis Implant)",
    "Opioid Tolerance (Medical Necessity)",
    "Anxiety (Situational / Trauma-Related)"
  ],
  potentialRisks: [
    "Iatrogenic Opioid Dependence (Relapse Risk under Incarceration)",
    "Device Catastrophic Failure (Lack of Specialized Care)",
    "Complex PTSD (Exacerbated by Institutional Environment)",
    "Severe Infection (compromised hardware site)",
    "Metallosis (metal toxicity)",
    "Aseptic loosening",
    "Severe bone loss",
    "Tissue necrosis",
    "Catastrophic structural failure"
  ],
  events: [
    {
      "date": "1998",
      "description": "Implantation of Phenix/Repiphysis expandable endoprosthesis."
    },
    {
      "date": "2001-Present",
      "description": "Dozens of major surgeries to address device failures and complications."
    },
    {
      "date": "2011",
      "description": "Significant and complex medical interventions to salvage limb function."
    },
    {
      "date": "N/A",
      "description": "Risk of sudden, traumatic collapse of the leg while walking or standing."
    },
    {
      "date": "N/A",
      "description": "Risk of periprosthetic fracture (femur snapping around the implant)."
    },
    {
      "date": "N/A",
      "description": "Risk of device unlocking/expanding unintentionally."
    }
  ],
  neglect: [
    "Failure to Recognize Trauma: Mr. Vega's 'freeze/fawn' response during the incident is a documented PTSD survival mechanism, not an admission of guilt.",
    "Correctional healthcare systems rely on a reactive care model, inadequate for monitoring the Repiphysis device.",
    "Lack of specialized diagnostic modalities (MARS-MRI, ion testing) in prison leads to missed intervention opportunities.",
    "Dangerous misinterpretation of mechanical collapse as a behavioral incident by security staff."
  ]
};
export const KNOWLEDGE_DATA = [
  {cat:"Pediatric Oncology",q:"What is the most common childhood cancer?",a:"Acute Lymphoblastic Leukemia (ALL) accounts for ~25% of all pediatric cancers.",diff:1},
  {cat:"Pediatric Oncology",q:"What gene is commonly mutated in Ewing's sarcoma?",a:"EWSR1-FLI1 fusion gene resulting from t(11;22)(q24;q12) translocation.",diff:4},
  {cat:"NEB Biology",q:"What is the powerhouse of the cell?",a:"Mitochondria — produces ATP via oxidative phosphorylation.",diff:1},
  {cat:"NEB Chemistry",q:"Balance: H₂ + O₂ → H₂O",a:"2H₂ + O₂ → 2H₂O",diff:1},
  {cat:"NEB Physics",q:"State Newton's Second Law",a:"F = ma; Net force equals mass times acceleration.",diff:1},
  {cat:"Medical Facts",q:"Normal adult heart rate range?",a:"60–100 beats per minute (bpm).",diff:1},
  {cat:"Medical Facts",q:"What does ECG stand for?",a:"Electrocardiogram — records electrical activity of the heart.",diff:1},
  {cat:"Medical Facts",q:"What is the normal SpO₂ range?",a:"95–100% is considered normal oxygen saturation.",diff:2},
  {cat:"NEB Biology",q:"Function of ribosomes?",a:"Protein synthesis — they translate mRNA into polypeptide chains.",diff:1},
  {cat:"Pediatric Oncology",q:"Wilms' tumor affects which organ?",a:"Kidney (nephroblastoma) — most common renal tumor in children.",diff:2},
  {cat:"Medical Facts",q:"What is the ABC of resuscitation?",a:"Airway, Breathing, Circulation — now updated to CAB (Circulation first).",diff:2},
  {cat:"NEB Chemistry",q:"pH of pure water at 25°C?",a:"pH 7.0 — neutral, as [H⁺] = [OH⁻] = 10⁻⁷ mol/L",diff:1},
  {cat:"NEB Physics",q:"Speed of light in vacuum?",a:"3 × 10⁸ m/s (299,792,458 m/s precisely).",diff:1},
  {cat:"Pediatric Oncology",q:"What is neuroblastoma?",a:"Malignant tumor of neural crest cells; most common extracranial solid tumor in children under 5.",diff:3},
  {cat:"Medical Facts",q:"Which vitamin is synthesized by sunlight?",a:"Vitamin D (cholecalciferol) — synthesized via UVB radiation on 7-dehydrocholesterol.",diff:2},
]

export const QUIZ_DATA = [
  {q:"ALL stands for:",opts:["Acute Lymphoblastic Leukemia","Atypical Lung Lesion","Advanced Liver Lymphoma","Aortic Leaflet Lesion"],ans:0,diff:"Kid",mode:"Serious",cat:"Oncology"},
  {q:"The powerhouse of the cell is the:",opts:["Nucleus","Ribosome","Mitochondria","Golgi apparatus"],ans:2,diff:"Kid",mode:"Serious",cat:"Biology"},
  {q:"Normal human body temperature is approximately:",opts:["35°C","37°C","39°C","41°C"],ans:1,diff:"Kid",mode:"Serious",cat:"Medical"},
  {q:"Which planet is closest to the Sun?",opts:["Venus","Earth","Mercury","Mars"],ans:2,diff:"Kid",mode:"Comedy",cat:"Science"},
  {q:"If a nurse says 'You have good veins,' it means:",opts:["You work out too much","She likes you","Easy IV access","You need more water"],ans:2,diff:"Kid",mode:"Comedy",cat:"Vibe"},
  {q:"E = mc² was proposed by:",opts:["Newton","Hawking","Einstein","Faraday"],ans:2,diff:"Student",mode:"Serious",cat:"Physics"},
  {q:"EWSR1-FLI1 fusion is characteristic of:",opts:["Neuroblastoma","Ewing's sarcoma","Wilms' tumor","Medulloblastoma"],ans:1,diff:"Scholar",mode:"Serious",cat:"Oncology"},
  {q:"What's the best pickup line for a pharmacist?",opts:["Are you aspirin?","Do you have a receipt?","Are you 100mg of Sertraline? Because you make me feel better.","Is this OTC?"],ans:2,diff:"Student",mode:"Comedy",cat:"Vibe"},
  {q:"Wilms' tumor (nephroblastoma) most commonly presents at age:",opts:["1–2 years","3–4 years","7–8 years","12+ years"],ans:1,diff:"Scholar",mode:"Serious",cat:"Oncology"},
  {q:"NEB Nepal Grade 12 compulsory subjects include:",opts:["English and Nepali only","English, Nepali, Maths, Social","English, Nepali, and one elective","Only elective subjects"],ans:0,diff:"Student",mode:"Serious",cat:"NEB"},
]

export const VIBE_DATA = [
  {quote:"Are you a defibrillator? Because you just restarted my heart.",tag:"Medical Flirt 💓"},
  {quote:"I told my patient to eat more greens. He ate a green Skittle. Close enough.",tag:"Doctor Comedy 😂"},
  {quote:"Why did the skeleton go to school? To improve its skull-s.",tag:"Science Pun 🦴"},
  {quote:"Are you an SSRI? Because I've been feeling better since you walked in.",tag:"Pharmacy Flirt 💊"},
  {quote:"The mitochondria is the powerhouse of the cell. And apparently, the answer to every biology exam.",tag:"Student Life 📚"},
  {quote:"I'm not saying nurses are superheroes, but I've never seen one and Captain America in the same room.",tag:"Nurse Appreciation 🦸"},
  {quote:"Why do doctors make terrible comedians? Because their delivery is always late.",tag:"Medical Joke 🤣"},
  {quote:"You must be an EKG because you make my heart flutter in all the right intervals.",tag:"Cardio Flirt ❤️"},
]

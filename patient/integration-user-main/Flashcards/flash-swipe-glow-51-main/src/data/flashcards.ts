export interface Flashcard {
  id: number;
  category: "First Aid" | "Emergency";
  question: string;
  answer: string;
  icon: string;
}

export const flashcardsData: Flashcard[] = [
  {
    id: 1,
    category: "First Aid",
    question: "What to do in case of fever?",
    answer: "Rest, drink fluids, monitor temperature, take paracetamol if needed.",
    icon: "🤒"
  },
  {
    id: 2,
    category: "First Aid", 
    question: "How to relieve period cramps at home?",
    answer: "Apply heat pad, gentle massage, drink warm fluids, light exercise.",
    icon: "🩸"
  },
  {
    id: 3,
    category: "Emergency",
    question: "What to do in a snake bite?",
    answer: "Keep patient calm, immobilize limb, do not suck venom, seek medical help immediately.",
    icon: "🐍"
  },
  {
    id: 4,
    category: "Emergency",
    question: "How to respond to a heart attack?",
    answer: "Call emergency services, keep patient calm, give aspirin if not allergic, start CPR if unconscious.",
    icon: "❤️"
  },
  {
    id: 5,
    category: "First Aid",
    question: "What to do in case of severe headache?",
    answer: "Rest in a quiet, dark place, take pain relievers like paracetamol or ibuprofen.",
    icon: "🤕"
  },
  {
    id: 6,
    category: "First Aid",
    question: "How to treat a minor burn?",
    answer: "Cool the burn under running water for 10-15 minutes, do not apply ice or toothpaste.",
    icon: "🔥"
  },
  {
    id: 7,
    category: "Emergency",
    question: "What to do if someone faints?",
    answer: "Lay flat, loosen tight clothing, check breathing, raise legs if safe, seek help.",
    icon: "💫"
  },
  {
    id: 8,
    category: "First Aid",
    question: "How to manage dehydration?",
    answer: "Give oral rehydration solution, drink water, avoid sugary or caffeinated drinks.",
    icon: "💧"
  },
  {
    id: 9,
    category: "First Aid",
    question: "What to do in case of food poisoning?",
    answer: "Drink plenty of fluids, rest, avoid solid foods initially, consult doctor if severe.",
    icon: "🤢"
  },
  {
    id: 10,
    category: "Emergency",
    question: "How to help someone choking?",
    answer: "Perform Heimlich maneuver or back blows depending on age and severity.",
    icon: "🫁"
  },
  {
    id: 11,
    category: "Emergency",
    question: "What to do in case of nosebleed?",
    answer: "Sit upright, pinch soft part of nose, lean forward slightly, seek help if persistent.",
    icon: "👃"
  },
  {
    id: 12,
    category: "First Aid",
    question: "How to handle sprained ankle?",
    answer: "Rest, elevate foot, apply ice, use compression bandage, avoid weight on ankle.",
    icon: "🦶"
  },
  {
    id: 13,
    category: "First Aid",
    question: "What to do for sudden dizziness?",
    answer: "Sit or lie down, drink water, avoid sudden movements, consult doctor if repeated.",
    icon: "💫"
  },
  {
    id: 14,
    category: "Emergency",
    question: "How to assist someone with asthma attack?",
    answer: "Help patient sit upright, give inhaler, stay calm and call emergency if severe.",
    icon: "🌬️"
  },
  {
    id: 15,
    category: "Emergency",
    question: "What to do in case of severe allergic reaction?",
    answer: "Call emergency services, administer epinephrine if available, keep patient lying down.",
    icon: "⚠️"
  },
  {
    id: 16,
    category: "First Aid",
    question: "How to manage mild cuts and scratches?",
    answer: "Clean wound, apply antiseptic, cover with bandage, monitor for infection.",
    icon: "🩹"
  },
  {
    id: 17,
    category: "First Aid",
    question: "What to do if bitten by a dog or animal?",
    answer: "Wash bite, apply antiseptic, seek medical attention for rabies vaccination.",
    icon: "🐕"
  },
  {
    id: 18,
    category: "Emergency",
    question: "How to help someone with low blood sugar?",
    answer: "Give sugary drink or snack, monitor until normal, seek medical advice if severe.",
    icon: "🍬"
  },
  {
    id: 19,
    category: "First Aid",
    question: "What to do during a seizure?",
    answer: "Lay patient on side, do not restrain, clear surrounding objects, time the seizure.",
    icon: "⚡"
  },
  {
    id: 20,
    category: "Emergency",
    question: "How to manage heat stroke?",
    answer: "Move patient to shade, cool with water or wet cloth, give fluids, seek urgent help.",
    icon: "☀️"
  }
];
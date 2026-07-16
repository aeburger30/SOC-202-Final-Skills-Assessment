export interface PhaseOption {
  id: string;
  label: string;
  fullText: string;
}

export interface Scenario {
  id: string;
  title: string;
  focus: string;
  setting: string;
  incident: string;
  nonverbalCues: string;
  outburst: string;
  partnerName: string;
  initialMessage: string;
  initialTension: number;
  initialBodyLanguage: string;
  initialPhoneStatus: string;
  phase1Title: string;
  phase1Prompt: string;
  phase1Options: PhaseOption[];
  phase2Title: string;
  phase2Prompt: string;
  phase2Options: PhaseOption[];
  phase3Title: string;
  phase3Prompt: string;
  phase3Options: PhaseOption[];
}

export const SCENARIOS: Scenario[] = [
  {
    id: "alex",
    title: "The Group Project Friction",
    focus: "Part 1 - \"I See You\" (Chapters 1-7)",
    setting: "You are sitting in a study pod on the second floor of the David O. McKay Library. It is late Wednesday afternoon, and the campus is busy. You are meeting with your partner for a general education class, Alex, to finalize your group presentation that is due this Friday. You have your laptop open and are ready to merge your research into the final slide deck.",
    incident: "Alex arrives twenty minutes late. They don't apologize or offer an explanation. Instead, they drop their heavy backpack loudly onto the floor, pull out a chair, and immediately slump down into it. They cross their arms tightly across their chest and stare blankly at the table.",
    nonverbalCues: "Alex takes their phone out and leaves it face-up on the desk. The screen keeps lighting up with notifications, and you notice Alex glancing at it anxiously every few seconds, their jaw clenched.",
    outburst: "\"I don't even have my section of the research. This whole week is just a complete disaster. The expectations for this assignment are completely ridiculous, and honestly, the professor just likes making us jump through hoops. I just feel bad about everything right now. There’s no point in even trying to make this presentation look good because we’re going to fail anyway. I'm just so done.\"",
    partnerName: "Alex",
    initialMessage: `*(Drops backpack heavily on the floor, slumps into a chair, crosses arms, and stares at the table. A phone screen lights up with notifications, which I glance at anxiously.)* "I don't even have my section of the research. This whole week is just a complete disaster. The expectations for this assignment are completely ridiculous, and honestly, the professor just likes making us jump through hoops. I just feel bad about everything right now. There’s no point in even trying to make this presentation look good because we’re going to fail anyway. I'm just so done."`,
    initialTension: 95,
    initialBodyLanguage: "Slumped in chair, crossed arms, staring defensively at the table",
    initialPhoneStatus: "Anxiously glancing at light-up phone screen",
    phase1Title: "Phase 1: Initial Physical & Relational Response",
    phase1Prompt: "Based on Alex's body language and arrival, which physical/relational tool will you deploy first?",
    phase1Options: [
      {
        id: "slant",
        label: "Employ SLANT Mechanics (leaning in, open body positioning)",
        fullText: "Employ SLANT Mechanics: Actively use body language (sitting up, leaning in, tracking) to create conversational safety and act as a 'midwife' to their ideas."
      },
      {
        id: "accompaniment",
        label: "Practice Accompaniment (\"Negative Effort\", patient deceleration)",
        fullText: "Practice Accompaniment ('Negative Effort'): Adopt a side-by-side presence, being patient ('lingerable'), and waiting without trying to force or fix the interaction."
      },
      {
        id: "slouch",
        label: "Eliminate SLOUCH / Attention Residue (setting aside phones/screens)",
        fullText: "Eliminate SLOUCH / Attention Residue: Address physical barriers by asking Alex to put their phone away so you can focus completely on a 'good talk'."
      },
      {
        id: "egotism",
        label: "Address the \"Egotism\" Diminisher (parking your own project worries)",
        fullText: "Address the 'Egotism' Diminisher: Consciously set aside your own timeline and need to get the project done to focus entirely on Alex's state."
      }
    ],
    phase2Title: "Phase 2: Addressing the Verbal Resistance",
    phase2Prompt: "Alex says the week is a disaster, the professor is unfair, and they \"just feel bad.\" Which tool will you use to process this statement?",
    phase2Options: [
      {
        id: "feeling_wheel",
        label: "The Feeling Wheel (deep emotional self-awareness upgrade)",
        fullText: "The Feeling Wheel (Emotional Self-Awareness): Use empathetic mirroring to help Alex move beyond the broad emotion of 'bad' to a precise, nuanced internal state (like inadequate or overwhelmed)."
      },
      {
        id: "untangling",
        label: "Untangling Objective Facts vs. Subjective Judgments",
        fullText: "Untangling Objective Facts vs. Subjective Judgments: Help Alex separate the verifiable reality of the rubric from their personal, subjective evaluation that the professor is just 'making us jump through hoops'."
      },
      {
        id: "naive_realism",
        label: "Checking \"Naïve Realism\" (challenging rigid default bias)",
        fullText: "Checking 'Naïve Realism': Recognize that Alex is assuming their disastrous perspective is the only objective truth, and gently challenge this static mindset."
      },
      {
        id: "illumination",
        label: "The Practice of Illumination (probing deep identity questions)",
        fullText: "The Practice of Illumination: Bypass the complaints entirely and ask a focused, insightful question that invites Alex to share their true self, separating their identity from this single failure."
      }
    ],
    phase3Title: "Phase 3: Setting the Conversational Domain",
    phase3Prompt: "To successfully navigate this interaction, which conversational domain must you operate in right now?",
    phase3Options: [
      {
        id: "practical",
        label: "The Practical Domain (focusing on logistics, schedules, work)",
        fullText: "The Practical Domain: The goal is to gather data, solve the logistical problem, and make a plan to finish the slides before Friday."
      },
      {
        id: "emotional",
        label: "The Emotional Domain (focusing on empathy, core stress, vulnerability)",
        fullText: "The Emotional Domain: The goal is to offer empathy, validate Alex's feelings, and build trust by prioritizing their emotional distress over the project."
      },
      {
        id: "social",
        label: "The Social Domain (focusing on team trust, worth, and identity validation)",
        fullText: "The Social Domain: The goal is to explore identity and relationships, reassuring Alex of their value and belonging within this project team."
      }
    ]
  },
  {
    id: "jordan",
    title: "The Silent Struggle",
    focus: "Part 2 - \"I See You in Your Struggles\" (Chapters 8-12)",
    setting: "You are walking into your apartment after a long day of classes. Your roommate, Jordan, is sitting at the kitchen table. Two weeks ago, Jordan’s grandfather—whom they were incredibly close to—passed away unexpectedly.",
    incident: "The apartment is unusually messy. The trash is overflowing, and there is a stack of Jordan's unopened mail and dishes piling up. Jordan is staring blankly at an open binder, but they haven't turned a page in ten minutes. They look completely drained of energy.",
    nonverbalCues: "When you ask how they are holding up, Jordan quickly closes the binder and forces a tight smile.",
    outburst: "\"I'm fine, really. I just need to catch up on all this homework. I mean, I survived the funeral, and I'm just going to keep on chugging, you know? There is no point in dwelling on things. I just gotta keep moving forward like nothing structurally altered my life.\"",
    partnerName: "Jordan",
    initialMessage: `*(Closes the binder and forces a tight smile)* "I'm fine, really. I just need to catch up on all this homework. I mean, I survived the funeral, and I'm just going to keep on chugging, you know? There is no point in dwelling on things. I just gotta keep moving forward like nothing structurally altered my life." *(Immediately opens laptop, clearly trying to end the conversation, hands trembling slightly)*`,
    initialTension: 90,
    initialBodyLanguage: "Hunched over table, forced tight smile, hands trembling slightly",
    initialPhoneStatus: "Staring blankly at an open laptop screen",
    phase1Title: "Phase 1: Initial Support (Responding to Despair)",
    phase1Prompt: "Jordan is clearly depleted of psychic and cognitive energy. How will you initially support them without causing them to become defensive?",
    phase1Options: [
      {
        id: "small_touch",
        label: "Offer a \"Small Touch\": Provide practical, proactive support requiring no decisions.",
        fullText: "Offer a 'Small Touch': Provide practical, proactive support that requires absolutely no decision-making or reciprocation from Jordan."
      },
      {
        id: "nonverbal_presence",
        label: "Master Non-Verbal Presence: Provide steady support without needing to 'fix'.",
        fullText: "Master Non-Verbal Presence: Use active listening cues like leaning forward and nodding to provide steady support without needing to 'fix' anything."
      },
      {
        id: "reflective",
        label: "Utilize Reflective Responses: Stay strictly with emotional content of statements.",
        fullText: "Utilize Reflective Responses: Stay strictly with the emotional content of their statements rather than debating the factual accuracy of whether they are truly 'fine'."
      }
    ],
    phase2Title: "Phase 2: Addressing the Sacred Flaw (The Art of Empathy)",
    phase2Prompt: "Jordan is exhibiting the defensive architecture of \"Avoidance\"—minimizing emotions. Which empathy skill will you use?",
    phase2Options: [
      {
        id: "mirroring",
        label: "Mirroring: Accurately 'catch' their underlying emotion through resonance.",
        fullText: "Mirroring: Accurately 'catch' their underlying emotion through physical resonance and observation so they feel seen and validated."
      },
      {
        id: "mentalizing",
        label: "Mentalizing: Draw on experiences to build a theory of mind.",
        fullText: "Mentalizing: Draw on your own experiences to build a theory of mind regarding why Jordan feels they must pretend everything is fine."
      },
      {
        id: "caring",
        label: "Caring: Address core unmet needs rather than defensive surface behavior.",
        fullText: "Caring: Move beyond your own perspective to provide what Jordan truly needs to feel safe and open, addressing their core unmet needs rather than their defensive surface behavior."
      }
    ],
    phase3Title: "Phase 3: Facilitating the Grief Model",
    phase3Prompt: "Jordan is relying on 'Assimilation', pretending nothing changed. Which 'Excavation' technique will you use?",
    phase3Options: [
      {
        id: "family_narratives",
        label: "Unearthing Family Narratives: See deep grandfather values.",
        fullText: "Unearthing Family Narratives: Ask specific questions to help Jordan see the deep values embedded in their upbringing by their grandfather."
      },
      {
        id: "filling_calendar",
        label: "\"Filling in the Calendar\": Build coherent narrative of their history.",
        fullText: "\"Filling in the Calendar\": Ask questions about specific past periods of Jordan's life with their grandfather to help construct a coherent narrative of their history."
      },
      {
        id: "just_talking",
        label: "Just Talking and Sharing Stories: Serious, collaborative reflection.",
        fullText: "Just Talking and Sharing Stories: Have a serious, collaborative conversation to reflect on the journey of grief, share stories about the grandfather, and imagine what the future looks like."
      }
    ]
  },
  {
    id: "taylor",
    title: "The Application Grind",
    focus: "Part 3 - \"I See You in Your Strengths\" (Chapters 13-17)",
    setting: "It is late Thursday evening in your apartment. Your roommate, Taylor, has been glued to their laptop at the kitchen table for the past six hours. They are finalizing a massive portfolio and application for a highly competitive, career-making summer internship.",
    incident: "The kitchen table is covered in highly organized stacks of paper, highlighters, and sticky notes. Taylor looks exhausted but intensely focused. You walk in to grab a snack and casually suggest that they should take a break, watch a show with you, and stop stressing so much. Taylor snaps at you without looking up from the screen.",
    nonverbalCues: "Glued to laptop screen, typing furiously, shoulders hunched, completely closed off to social interruptions.",
    outburst: "I can't just 'take a break.' This internship determines my entire career trajectory. You don't understand how much is riding on this. If this portfolio isn't completely flawless, I won't even get an interview. I just have to get this perfect, and I don't have the emotional energy for anything else right now.",
    partnerName: "Taylor",
    initialMessage: `*(Glued to laptop screen at the kitchen table, surrounded by highly organized stacks of paper, highlighters, and sticky notes, typing furiously without looking up)* "I can't just 'take a break.' This internship determines my entire career trajectory. You don't understand how much is riding on this. If this portfolio isn't completely flawless, I won't even get an interview. I just have to get this perfect, and I don't have the emotional energy for anything else right now."`,
    initialTension: 90,
    initialBodyLanguage: "Hunched over laptop, typing furiously, jaw clenched in intense focus",
    initialPhoneStatus: "Glued to laptop screen, surrounded by organized papers",
    phase1Title: "Addressing the Friction",
    phase1Prompt: "Taylor just snapped at you for suggesting they take a break. Instead of getting defensive, which Part 3 mindset will you use to process their reaction?",
    phase1Options: [
      {
        id: "depersonalizing_imagos",
        label: "1. Depersonalizing via Imagos: Recognize that Taylor is projecting a specific archetype (the intense, burdened scholar) to validate their values; I will not take their friction personally and will instead validate their grit.",
        fullText: "Depersonalizing via Imagos: Recognize that Taylor is projecting a specific archetype (the intense, burdened scholar) to validate their values; I will not take their friction personally and will instead validate their grit."
      },
      {
        id: "decoding_personality_energy",
        label: "2. Decoding Personality Energy: Recognize that Taylor's high \"Conscientiousness\" is currently manifesting as rigidity and workaholism; I will validate their incredible work ethic rather than attacking their lack of balance.",
        fullText: "Decoding Personality Energy: Recognize that Taylor's high \"Conscientiousness\" is currently manifesting as rigidity and workaholism; I will validate their incredible work ethic rather than attacking their lack of balance."
      },
      {
        id: "respecting_life_task",
        label: "3. Respecting the Life Task: Recognize that Taylor is deep in \"Career Consolidation\" and is understandably emotionally \"sealed up\"; I will respect their intense focus rather than demanding they be emotionally vulnerable right now.",
        fullText: "Respecting the Life Task: Recognize that Taylor is deep in \"Career Consolidation\" and is understandably emotionally \"sealed up\"; I will respect their intense focus rather than demanding they be emotionally vulnerable right now."
      }
    ],
    phase2Title: "The Conversational Pivot",
    phase2Prompt: "Now that you have internally processed the friction, how will you verbally engage Taylor to support them without distracting them?",
    phase2Options: [
      {
        id: "sounding_board",
        label: "1. Act as a Sounding Board (Life Tasks): Ask them specifically about the logistics of their project (e.g., \"What is the most challenging or exciting part of the portfolio you are working on?\").",
        fullText: "Act as a Sounding Board (Life Tasks): Ask them specifically about the logistics of their project (e.g., \"What is the most challenging or exciting part of the portfolio you are working on?\")."
      },
      {
        id: "good_question",
        label: "2. Ask a \"Good Question\" (Imagos): Ask about a \"High Point\" or \"Turning Point\" to help them remember the core narrative of why they want this career so badly, getting them out of the stressful weeds.",
        fullText: "Ask a \"Good Question\" (Imagos): Ask about a \"High Point\" or \"Turning Point\" to help them remember the core narrative of why they want this career so badly, getting them out of the stressful weeds."
      },
      {
        id: "apply_wisdom",
        label: "3. Apply Wisdom (Eulogy Virtues): Shift away from their \"resume\" goals entirely and express sincere admiration for their character, humility, and the dedication they are showing.",
        fullText: "Apply Wisdom (Eulogy Virtues): Shift away from their \"resume\" goals entirely and express sincere admiration for their character, humility, and the dedication they are showing."
      }
    ],
    phase3Title: "The Active Validation",
    phase3Prompt: "To successfully support Taylor, what active communication choice will you make in your dialogue to validate their strengths?",
    phase3Options: [
      {
        id: "code_switching",
        label: "1. Code-Switching (Imagos): I will actively adapt my communication style to match their current \"Imago,\" speaking in terms of ambition and future-building rather than trying to force a soft, emotional check-in.",
        fullText: "Code-Switching (Imagos): I will actively adapt my communication style to match their current \"Imago,\" speaking in terms of ambition and future-building rather than trying to force a soft, emotional check-in."
      },
      {
        id: "shift_eulogy",
        label: "2. Shift to Eulogy Virtues (Wisdom): Instead of praising the prestige of the internship (a \"resume\" virtue), I will explicitly validate Taylor’s deeper character, grit, and dedication.",
        fullText: "Shift to Eulogy Virtues (Wisdom): Instead of praising the prestige of the internship (a \"resume\" virtue), I will explicitly validate Taylor’s deeper character, grit, and dedication."
      },
      {
        id: "acknowledge_quest",
        label: "3. Acknowledge the Quest (Life Tasks): I will explicitly validate the importance of this specific milestone, actively affirming that their intense focus makes complete sense for the vocation they are pursuing.",
        fullText: "Acknowledge the Quest (Life Tasks): I will explicitly validate the importance of this specific milestone, actively affirming that their intense focus makes complete sense for the vocation they are pursuing."
      }
    ]
  }
];

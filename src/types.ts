export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  skills_detected?: string[];
  alex_tension?: number;
  explanation?: string;
  timestamp: string;
}

export interface AlexState {
  tension: number; // 0 to 100
  bodyLanguage: string;
  phoneStatus: string;
}

export interface SkillItem {
  id: string;
  name: string;
  chapter: string;
  description: string;
  details: string;
  completed: boolean;
  type: "positive" | "negative";
}

export interface FeelingNode {
  name: string;
  color: string;
  children?: FeelingNode[];
}

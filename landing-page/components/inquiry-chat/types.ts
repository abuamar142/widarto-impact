export type Mode = "modal" | "inline";

export type BubbleSide = "wi" | "client";

export interface TextField {
  key: string;
  label: string;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}

export interface Option {
  title: string;
  desc?: string;
}

export interface Prompt {
  side: BubbleSide;
  text: string;
  emoji?: boolean;
}

export type CardConfig =
  | { type: "text"; fields: TextField[]; showBack: boolean }
  | {
      type: "option";
      label: string;
      dataKey: string;
      options: Option[];
      multi: boolean;
      showBack: boolean;
    }
  | { type: "review"; showBack: boolean };

export interface StepConfig {
  id: number;
  prompts: Prompt[];
  card: CardConfig | null;
}

export interface InquiryChatProps {
  mode?: Mode;
  onClose?: () => void;
}

/* ─── Chat Message Types ─── */

export type ChatMessage =
  | { id: string; role: "wi"; text: string; emoji?: boolean }
  | { id: string; role: "user"; text: string; fieldKey?: string };

/* ─── Question Types ─── */

export type InputType = "text" | "textarea" | "email" | "date" | "options" | "review";

export interface ChatQuestion {
  id: number;
  wiPrompt: string;
  inputType: InputType;
  fieldKey?: string;
  label?: string;
  placeholder?: string;
  options?: Option[];
  multi?: boolean;
  required?: boolean;
}

/* ─── State Machine ─── */

export type ChatPhase =
  | { type: "intro" }
  | { type: "typing"; questionIndex: number }
  | { type: "waiting"; questionIndex: number }
  | { type: "submitting" }
  | { type: "success" }
  | { type: "error"; message: string };

export interface ChatState {
  messages: ChatMessage[];
  phase: ChatPhase;
  formData: Record<string, unknown>;
  errors: Record<string, string | undefined>;
  isSubmitting: boolean;
}

export type ChatAction =
  | { type: "START" }
  | { type: "WI_MESSAGE_TYPED"; text: string }
  | { type: "VALIDATE_AND_SEND"; value: string | string[]; fieldKey?: string }
  | { type: "GO_BACK" }
  | { type: "SUBMIT" }
  | { type: "SUBMIT_SUCCESS" }
  | { type: "SUBMIT_ERROR"; message: string }
  | { type: "RETRY" };

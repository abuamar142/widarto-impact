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

export interface StepConfig {
  prompts: { side: BubbleSide; html: string; emoji?: boolean }[];
  card:
    | { type: "text"; fields: TextField[]; showBack: boolean }
    | { type: "option"; label: string; dataKey: string; options: Option[]; multi: boolean; showBack: boolean }
    | { type: "summary"; showBack: boolean }
    | null;
}

export interface InquiryChatProps {
  mode?: Mode;
  onClose?: () => void;
}

export type ChatItem = {
  type: string;
  key: string;
  side?: BubbleSide;
  html?: string;
  emoji?: boolean;
  animate?: boolean;
  delay?: number;
  hideMeta?: boolean;
  fields?: TextField[];
  mode?: string;
  showBack?: boolean;
  label?: string;
  dataKey?: string;
  options?: Option[];
  multi?: boolean;
};

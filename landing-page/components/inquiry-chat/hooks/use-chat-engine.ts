"use client";

import { useReducer, useRef, useCallback, useEffect } from "react";
import { getIntroMessages, getQuestions } from "../config";
import { validateQuestion } from "../schema";
import type { ChatState, ChatAction, Mode, ChatMessage } from "../types";

const QUESTIONS = getQuestions();
const TOTAL_QUESTIONS = QUESTIONS.length;
const TYPING_SPEED_MS = 25;
const TYPING_BASE_DELAY = 400;

const initialState: ChatState = {
  messages: [],
  phase: { type: "intro" },
  formData: {},
  errors: {},
  isSubmitting: false,
};

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case "START": {
      const intro = getIntroMessages();
      const messages: ChatMessage[] = intro.map((p, i) => ({
        id: `intro-${i}`,
        role: p.side === "wi" ? "wi" : "user",
        text: p.text,
        emoji: p.emoji,
      }));
      return {
        ...state,
        messages,
        phase: { type: "typing", questionIndex: 0 },
      };
    }

    case "WI_MESSAGE_TYPED": {
      const qIdx =
        state.phase.type === "typing"
          ? state.phase.questionIndex
          : state.phase.type === "waiting"
            ? state.phase.questionIndex
            : 0;

      return {
        ...state,
        messages: [
          ...state.messages,
          {
            id: `wi-${Date.now()}-${qIdx}`,
            role: "wi",
            text: action.text,
          },
        ],
        phase: { type: "waiting", questionIndex: qIdx },
      };
    }

    case "VALIDATE_AND_SEND": {
      const currentQIdx =
        state.phase.type === "waiting"
          ? state.phase.questionIndex
          : state.phase.type === "typing"
            ? state.phase.questionIndex
            : 0;

      // Validate
      const errors = validateQuestion(currentQIdx, action.value);
      if (Object.keys(errors).length > 0) {
        return { ...state, errors };
      }

      // Add user message
      const displayText = Array.isArray(action.value)
        ? action.value.join(", ")
        : String(action.value || "");

      const newMessages: ChatMessage[] = [
        ...state.messages,
        {
          id: `user-${Date.now()}-${currentQIdx}`,
          role: "user",
          text: displayText,
          fieldKey: action.fieldKey,
        },
      ];

      // Update formData
      const newFormData = action.fieldKey
        ? { ...state.formData, [action.fieldKey]: action.value }
        : state.formData;

      // Check if this is the last question (review)
      const nextQIdx = currentQIdx + 1;
      if (nextQIdx >= TOTAL_QUESTIONS) {
        return {
          ...state,
          messages: newMessages,
          formData: newFormData,
          phase: { type: "waiting", questionIndex: currentQIdx },
          errors: {},
        };
      }

      // Go to next question
      return {
        ...state,
        messages: newMessages,
        formData: newFormData,
        phase: { type: "typing", questionIndex: nextQIdx },
        errors: {},
      };
    }

    case "GO_BACK": {
      const currentQIdx =
        state.phase.type === "waiting"
          ? state.phase.questionIndex
          : state.phase.type === "typing"
            ? state.phase.questionIndex
            : 0;

      const prevQIdx = Math.max(0, currentQIdx - 1);

      // Find and remove last user message and its preceding WI message
      let newMessages = [...state.messages];
      // Remove last user message
      const lastUserIdx = newMessages.findLastIndex((m) => m.role === "user");
      if (lastUserIdx >= 0) {
        newMessages = newMessages.slice(0, lastUserIdx);
      }
      // Remove last WI message (the question)
      const lastWIIdx = newMessages.findLastIndex((m) => m.role === "wi");
      if (lastWIIdx >= 0 && lastWIIdx > 0) {
        // Keep intro messages, remove only the question prompt
        newMessages = newMessages.slice(0, lastWIIdx);
      }

      // Remove formData for previous question
      const prevQuestion = QUESTIONS[prevQIdx];
      const newFormData = { ...state.formData };
      if (prevQuestion?.fieldKey) {
        delete newFormData[prevQuestion.fieldKey];
      }

      return {
        ...state,
        messages: newMessages,
        formData: newFormData,
        phase: { type: "typing", questionIndex: prevQIdx },
        errors: {},
      };
    }

    case "SUBMIT": {
      return { ...state, phase: { type: "submitting" }, isSubmitting: true };
    }

    case "SUBMIT_SUCCESS": {
      const closingMessages: ChatMessage[] = [
        {
          id: `wi-close-1-${Date.now()}`,
          role: "wi",
          text: "Perfect. Thank you for sharing.",
        },
        {
          id: `wi-close-2-${Date.now()}`,
          role: "wi",
          text: "We'll review your inquiry carefully and get back to you with the best next step if the project aligns.",
        },
        {
          id: `user-close-${Date.now()}`,
          role: "user",
          text: "Sounds good.",
        },
        {
          id: `wi-close-3-${Date.now()}`,
          role: "wi",
          text: "Speak soon.",
        },
      ];
      return {
        ...state,
        messages: [...state.messages, ...closingMessages],
        phase: { type: "success" },
        isSubmitting: false,
      };
    }

    case "SUBMIT_ERROR": {
      return {
        ...state,
        messages: [
          ...state.messages,
          {
            id: `wi-err-${Date.now()}`,
            role: "wi",
            text: "Sorry, something went wrong while sending your inquiry.",
          },
        ],
        phase: { type: "error", message: action.message },
        isSubmitting: false,
      };
    }

    case "RETRY": {
      return {
        ...state,
        phase: { type: "waiting", questionIndex: TOTAL_QUESTIONS - 1 },
        errors: {},
      };
    }

    default:
      return state;
  }
}

/* ─── Hook ─── */

export function useChatEngine(mode: Mode, onClose?: () => void) {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  const formDataRef = useRef(state.formData);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep ref in sync
  useEffect(() => {
    formDataRef.current = state.formData;
  }, [state.formData]);

  // Typing effect side-effect — use primitives to avoid infinite loops
  const phaseType = state.phase.type;
  const questionIndex = phaseType === "typing" ? state.phase.questionIndex : -1;

  useEffect(() => {
    if (phaseType !== "typing") return;
    if (questionIndex < 0) return;

    const question = QUESTIONS[questionIndex];
    if (!question) return;

    // Clear any existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    const delay = TYPING_BASE_DELAY + question.wiPrompt.length * TYPING_SPEED_MS;
    typingTimeoutRef.current = setTimeout(() => {
      dispatch({ type: "WI_MESSAGE_TYPED", text: question.wiPrompt });
      typingTimeoutRef.current = null;
    }, delay);

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
    };
  }, [phaseType, questionIndex]);

  // Auto-scroll when messages change
  const messagesLength = state.messages.length;

  useEffect(() => {
    if (!isNearBottomRef.current) return;

    const container = chatContainerRef.current;
    if (!container) return;

    // Find the scrollable child (MessageList div)
    const scrollable = container.querySelector('.chat-scroll') as HTMLElement | null;
    if (!scrollable) return;

    const raf = requestAnimationFrame(() => {
      scrollable.scrollTo({ top: scrollable.scrollHeight, behavior: "smooth" });
    });

    return () => cancelAnimationFrame(raf);
  }, [messagesLength]);

  // Track scroll position
  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container) return;

    const scrollable = container.querySelector('.chat-scroll') as HTMLElement | null;
    if (!scrollable) return;

    const handleScroll = () => {
      const threshold = 100;
      isNearBottomRef.current =
        scrollable.scrollHeight - scrollable.scrollTop - scrollable.clientHeight < threshold;
    };

    scrollable.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollable.removeEventListener("scroll", handleScroll);
  }, []);

  const start = useCallback(() => {
    dispatch({ type: "START" });
  }, []);

  const send = useCallback((value: string | string[], fieldKey?: string) => {
    dispatch({ type: "VALIDATE_AND_SEND", value, fieldKey });
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: "GO_BACK" });
  }, []);

  const submit = useCallback(async () => {
    dispatch({ type: "SUBMIT" });

    try {
      const payload = {
        ...formDataRef.current,
        support: Array.isArray(formDataRef.current.support)
          ? formDataRef.current.support
          : [],
        otherServiceDetails: "",
        specificInvestmentDetails: "",
        additionalNotes: "",
      };

      const response = await fetch("/api/send-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        dispatch({ type: "SUBMIT_SUCCESS" });
      } else {
        dispatch({ type: "SUBMIT_ERROR", message: "Failed to send. Please try again." });
      }
    } catch {
      dispatch({ type: "SUBMIT_ERROR", message: "Network error. Please check your connection and try again." });
    }
  }, []);

  const retry = useCallback(() => {
    dispatch({ type: "RETRY" });
  }, []);

  const currentQuestionIndex =
    state.phase.type === "typing" || state.phase.type === "waiting"
      ? state.phase.questionIndex
      : state.phase.type === "submitting" || state.phase.type === "error"
        ? TOTAL_QUESTIONS - 1
        : 0;

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return {
    mode,
    onClose,
    state,
    currentQuestionIndex,
    currentQuestion,
    totalQuestions: TOTAL_QUESTIONS,
    questions: QUESTIONS,
    chatContainerRef,
    start,
    send,
    goBack,
    submit,
    retry,
  };
}

export type ChatEngine = ReturnType<typeof useChatEngine>;

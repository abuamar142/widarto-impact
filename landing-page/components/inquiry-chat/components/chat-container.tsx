"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ChatContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const ChatContainer = forwardRef<HTMLDivElement, ChatContainerProps>(
  function ChatContainer({ children, className }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col h-full w-full overflow-hidden",
          className
        )}
        style={{ background: "rgba(255, 255, 255, 0.96)" }}
      >
        {children}
      </div>
    );
  }
);

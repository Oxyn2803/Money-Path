import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MessageRole = "user" | "assistant";

export interface MessageProps {
  role: MessageRole;
  avatar?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Fila de mensaje para Money AI (alineación diferenciada usuario vs asistente). */
export function Message({
  role,
  avatar,
  children,
  className,
}: MessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex w-full items-start gap-3 animate-fade-in",
        isUser ? "justify-end" : "justify-start",
        className,
      )}
    >
      {!isUser && avatar ? <div className="shrink-0">{avatar}</div> : null}
      <div
        className={cn(
          "flex max-w-[85%] flex-col gap-2 sm:max-w-[78%]",
          isUser ? "items-end" : "items-start",
        )}
      >
        {children}
      </div>
      {isUser && avatar ? <div className="shrink-0">{avatar}</div> : null}
    </div>
  );
}

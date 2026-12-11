"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconInfo,
  IconPlus,
  IconSparkles,
  IconSpinner,
  IconAlertTriangle,
} from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Bubble } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Message } from "@/components/ui/message";
import { MessageScroller } from "@/components/ui/message-scroller";
import { Skeleton } from "@/components/ui/skeleton";
import { useDictionary } from "@/lib/i18n";
import type { AIAnswer, ChatMessage, ConversationRef } from "@/lib/moneyai/types";

export interface ContextCardItem {
  label: string;
  value: string;
}

/* ── Tarjeta de respuesta estructurada ───────────────────────────────── */

function AnswerCard({ answer }: { answer: AIAnswer }) {
  const dict = useDictionary();
  const s = dict.moneyAI.structure;
  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{s.summary}</p>
        <p className="mt-1 text-sm font-semibold text-text">{answer.summary}</p>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{s.explanation}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{answer.explanation}</p>
      </div>
      {answer.dataUsed.length > 0 ? (
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{s.dataUsed}</p>
          <ul className="mt-1 flex flex-col gap-1">
            {answer.dataUsed.map((datum, index) => (
              <li key={index} className="flex items-center gap-2 text-xs tabular-nums text-text">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary-400" />
                {datum}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {answer.impact ? (
        <div className="rounded-xl bg-primary-soft/60 px-3.5 py-2.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary-700">{s.impact}</p>
          <p className="mt-1 text-xs leading-relaxed text-primary-900">{answer.impact}</p>
        </div>
      ) : null}
      {answer.nextStep ? (
        <Link
          href={answer.nextStep.href}
          className="group flex items-center justify-between gap-2 rounded-xl bg-primary-950 px-4 py-3 text-primary-50 transition-colors hover:bg-primary-900"
        >
          <span className="flex items-center gap-2 text-xs font-semibold">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-300">{s.nextStep}</span>
            {answer.nextStep.text}
          </span>
          <IconArrowRight size={16} className="shrink-0 text-accent-300 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : null}
      {answer.needsMoreInfo ? (
        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-warning-strong">
          <IconAlertTriangle size={13} className="mt-0.5 shrink-0" />
          {dict.moneyAI.missingInfo}
        </p>
      ) : null}
    </div>
  );
}

/* ── Burbuja de mensaje ──────────────────────────────────────────────── */

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  const assistantAvatar = (
    <span
      aria-hidden
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#00C853]/15 text-[#00C853] border border-[#00C853]/30"
    >
      <IconSparkles size={15} />
    </span>
  );

  return (
    <Message role={isUser ? "user" : "assistant"} avatar={isUser ? undefined : assistantAvatar}>
      <Bubble variant={isUser ? "user" : "assistant"}>
        {isUser ? (
          <p className="text-sm leading-relaxed">{message.content}</p>
        ) : message.answer ? (
          <AnswerCard answer={message.answer} />
        ) : (
          <p className="whitespace-pre-line text-sm leading-relaxed text-text">{message.content}</p>
        )}
      </Bubble>
    </Message>
  );
}

/* ── Módulo completo ─────────────────────────────────────────────────── */

export function MoneyAIModule({
  contextCards,
  showNoDataNote,
}: {
  contextCards: ContextCardItem[];
  showNoDataNote: boolean;
}) {
  const dict = useDictionary();
  const [conversations, setConversations] = useState<ConversationRef[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const loadConversations = useCallback(async () => {
    try {
      const response = await fetch("/api/money-ai");
      if (!response.ok) return;
      const data = (await response.json()) as { conversations: ConversationRef[] };
      setConversations(data.conversations);
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    void loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const loadMessages = useCallback(async (conversationId: string) => {
    setLoadingMessages(true);
    try {
      const response = await fetch(`/api/money-ai?conversationId=${conversationId}`);
      if (!response.ok) return;
      const data = (await response.json()) as { messages: ChatMessage[] };
      setMessages(data.messages);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  function selectConversation(conversationId: string) {
    setActiveId(conversationId);
    void loadMessages(conversationId);
  }

  function newChat() {
    setActiveId(null);
    setMessages([]);
  }

  async function send(event?: FormEvent, forced?: string) {
    event?.preventDefault();
    const text = (forced ?? input).trim();
    if (!text || loading) return;
    setInput("");
    setLoading(true);
    const userMessage: ChatMessage = {
      id: `tmp-${Date.now()}`,
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    try {
      const response = await fetch("/api/money-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, conversationId: activeId }),
      });
      if (!response.ok) throw new Error("request failed");
      const data = (await response.json()) as { conversationId: string; answer: AIAnswer };
      setActiveId(data.conversationId);
      const assistantMessage: ChatMessage = {
        id: `tmp-assistant-${Date.now()}`,
        role: "assistant",
        content: `${data.answer.summary}\n\n${data.answer.explanation}`,
        answer: data.answer,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      void loadConversations();
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `tmp-error-${Date.now()}`,
          role: "assistant",
          content: dict.moneyAI.missingInfo,
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      {/* Sidebar: historial + contexto */}
      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle className="text-sm">{dict.moneyAI.history}</CardTitle>
            <Button size="sm" variant="secondary" iconLeft={<IconPlus size={13} />} onClick={newChat}>
              {dict.moneyAI.newChat}
            </Button>
          </CardHeader>
          <CardContent>
            {loadingHistory ? (
              <div className="flex flex-col gap-2 py-2">
                <Skeleton className="h-8 w-full rounded-lg" />
                <Skeleton className="h-8 w-4/5 rounded-lg" />
              </div>
            ) : conversations.length === 0 ? (
              <p className="py-2 text-xs text-faint">{dict.moneyAI.emptyHistory}</p>
            ) : (
              <ul className="flex flex-col gap-1">
                {conversations.map((conversation) => (
                  <li key={conversation.id}>
                    <button
                      type="button"
                      onClick={() => selectConversation(conversation.id)}
                      className={`w-full truncate rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        activeId === conversation.id
                          ? "bg-primary-soft text-primary-800"
                          : "text-muted hover:bg-background"
                      }`}
                    >
                      {conversation.title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card className="border-primary-100 bg-primary-50/40">
          <CardHeader className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary-950 text-accent-300">
              <IconSparkles size={14} />
            </span>
            <CardTitle className="text-sm">{dict.moneyAI.contextTitle}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {contextCards.map((card) => (
              <div key={card.label} className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted">{card.label}</span>
                <span className="text-xs font-semibold tabular-nums text-text">{card.value}</span>
              </div>
            ))}
            {showNoDataNote ? (
              <p className="mt-1 text-[11px] leading-relaxed text-warning-strong">{dict.moneyAI.noDataNote}</p>
            ) : null}
          </CardContent>
        </Card>
      </div>

      {/* Conversación */}
      <div className="flex flex-col">
        <Card className="flex h-[500px] flex-col overflow-hidden p-0">
          {messages.length === 0 && !loading ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-10 text-center">
              <span className="grid h-16 w-16 animate-rise place-items-center rounded-2xl border border-[#00C853]/30 bg-[#00C853]/12 text-[#00C853]">
                <IconSparkles size={28} />
              </span>
              <p className="max-w-sm text-sm font-medium leading-relaxed text-muted">
                {dict.moneyAI.subtitle}
              </p>
              <div className="mt-2 flex max-w-lg flex-wrap justify-center gap-2">
                {dict.moneyAI.quick.map((question) => (
                  <Button
                    key={question}
                    variant="outline"
                    size="sm"
                    className="shrink-0"
                    onClick={() => void send(undefined, question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <MessageScroller scrollKey={messages.length + (loading ? 1 : 0)}>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {loading ? (
                <Message
                  role="assistant"
                  avatar={
                    <span
                      aria-hidden
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#00C853]/30 bg-[#00C853]/15 text-[#00C853]"
                    >
                      <IconSparkles size={15} />
                    </span>
                  }
                >
                  <Bubble variant="assistant">
                    <div
                      role="status"
                      aria-label={dict.moneyAI.thinking}
                      className="flex items-center gap-1.5 py-1"
                    >
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#00C853]"
                          style={{ animationDelay: `${dot * 0.15}s`, animationDuration: "0.9s" }}
                        />
                      ))}
                    </div>
                  </Bubble>
                </Message>
              ) : null}
            </MessageScroller>
          )}
        </Card>

        {/* Sugerencias sobre el input cuando ya hay conversación */}
        {messages.length > 0 ? (
          <div className="mt-3 mp-scroller flex gap-2 overflow-x-auto overscroll-x-contain pb-1">
            {dict.moneyAI.quick.slice(0, 5).map((question) => (
              <Button
                key={question}
                variant="outline"
                size="sm"
                className="shrink-0"
                onClick={() => void send(undefined, question)}
              >
                {question}
              </Button>
            ))}
          </div>
        ) : null}

        {/*
         * Contexto visible (Etapa 25): antes de escribir, el usuario ve qué
         * datos reales tiene Money AI sobre la mesa. Responde a "¿qué estoy
         * viendo?" y a "¿qué significa esto?" sin abrir otra pantalla.
         */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-faint">
            {dict.moneyAI.contextTitle}
          </span>
          {contextCards.slice(0, 6).map((card) => (
            <span
              key={card.label}
              className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted"
            >
              {card.label} <span className="tabular-nums text-text">{card.value}</span>
            </span>
          ))}
          {showNoDataNote ? (
            <span className="rounded-full border border-warning/30 bg-warning-soft px-2.5 py-1 text-[11px] font-semibold text-warning-strong">
              {dict.moneyAI.noDataNote}
            </span>
          ) : null}
        </div>

        <form onSubmit={send} className="mt-3">
          <InputGroup>
            <InputGroupTextarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send();
                }
              }}
              placeholder={dict.moneyAI.placeholder}
              maxLength={500}
              rows={1}
            />
            <InputGroupAddon>
              <InputGroupButton
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-[#00C853] px-3.5 text-[#0A0A0A] hover:bg-[#00A845]"
              >
                {loading ? <IconSpinner size={14} className="animate-spin" /> : dict.moneyAI.send}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>

        <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-faint">
          <IconInfo size={13} className="mt-0.5 shrink-0 text-accent-500" />
          {dict.moneyAI.safetyNote}
        </p>
      </div>
    </div>
  );
}

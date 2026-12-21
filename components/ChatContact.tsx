'use client';

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from 'react';
import { personalInfo } from '@/data/portfolio';
import {
    Send, Bot, X, MessageSquare,
    Github, Linkedin, Twitter, Download,
    Copy, Check
} from 'lucide-react';
import { handleChatMessage } from '@/lib/chatbot';

// ─── Types ────────────────────────────────────────────────────────────────────
type ChatMessage = { id: number; type: 'bot' | 'user'; text: string };
type ChatPhase = 'collect_name' | 'smart_chat';

const SMART_SUGGESTIONS = [
    'What is his tech stack?',
    'Show me his case studies',
    'Tell me about Roadside Rescue',
    'How does he use AI?',
    'How do I email him?',
];

function renderText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={i} className="font-semibold" style={{ color: 'var(--text)' }}>
                    {part.slice(2, -2)}
                </strong>
            );
        }
        return <span key={i}>{part}</span>;
    });
}

let msgIdCounter = 100;
function nextId() { return ++msgIdCounter; }

// ─── Chat Panel ───────────────────────────────────────────────────────────────
function ChatPanel({ onClose }: { onClose: () => void }) {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: 1, type: 'bot', text: `Hello! 👋 I'm Mohammad's AI assistant.` },
        { id: 2, type: 'bot', text: "I can answer questions about Mohammad's skills and projects. What is your name?" },
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [phase, setPhase] = useState<ChatPhase>('collect_name');
    const [userName, setUserName] = useState<string | undefined>(undefined);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const messagesRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = useCallback(() => {
        if (messagesRef.current) {
            messagesRef.current.scrollTo({
                top: messagesRef.current.scrollHeight,
                behavior: 'auto',
            });
        }
    }, []);

    useEffect(() => { scrollToBottom(); }, [messages, isTyping, scrollToBottom]);

    function addBotMessage(text: string) {
        setMessages((prev) => [...prev, { id: nextId(), type: 'bot', text }]);
    }
    function addUserMessage(text: string) {
        setMessages((prev) => [...prev, { id: nextId(), type: 'user', text }]);
    }
    function botReply(text: string, delay = 1000) {
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            addBotMessage(text);
        }, delay);
    }

    const handleSend = (text = inputValue) => {
        const trimmed = text.trim();
        if (!trimmed || isTyping) return;

        addUserMessage(trimmed);
        setInputValue('');

        if (phase === 'collect_name') {
            const firstName = trimmed.split(' ')[0];
            const capped = firstName.charAt(0).toUpperCase() + firstName.slice(1);
            setUserName(capped);
            botReply(
                `Great to meet you, ${capped}! Feel free to ask about Mohammad's tech stack, case studies, engineering background, or how to get in touch.`,
                1000
            );
            setTimeout(() => {
                setPhase('smart_chat');
                setShowSuggestions(true);
            }, 1200);
        } else {
            const response = handleChatMessage(trimmed, userName);
            botReply(response, 800);
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div
            className="flex flex-col"
            style={{
                height: '100%',
                background: 'var(--surface)',
                borderRadius: '14px',
                overflow: 'hidden',
            }}
        >
            {/* Header */}
            <div
                className="flex items-center gap-3 px-4 py-3 border-b shrink-0"
                style={{ borderColor: 'var(--border)' }}
            >
                <div className="relative">
                    <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{
                            background: 'rgba(var(--accent-rgb),0.1)',
                            border: '1px solid rgba(var(--accent-rgb),0.2)',
                            color: 'var(--accent)',
                        }}
                    >
                        <Bot className="w-4 h-4" />
                    </div>
                    <span
                        className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                        style={{ background: '#22c55e', borderColor: 'var(--surface)' }}
                    />
                </div>
                <div className="flex-1">
                    <div className="font-semibold text-sm" style={{ color: 'var(--text)' }}>
                        Mohammad&apos;s Assistant
                    </div>
                    <div
                        className="text-xs font-mono flex items-center gap-1"
                        style={{ color: 'var(--muted)' }}
                    >
                        <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: '#22c55e' }}
                        />
                        Portfolio AI Guide · Active
                    </div>
                </div>
                <button
                    onClick={onClose}
                    aria-label="Close chat"
                    className="btn-icon w-7 h-7 flex items-center justify-center rounded-full"
                >
                    <X className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* Messages */}
            <div
                ref={messagesRef}
                className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
                data-lenis-prevent
            >
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                    >
                        {msg.type === 'bot' && (
                            <div
                                className="w-5 h-5 rounded-md shrink-0 flex items-center justify-center mb-0.5"
                                style={{
                                    background: 'rgba(var(--accent-rgb),0.1)',
                                    border: '1px solid rgba(var(--accent-rgb),0.2)',
                                    color: 'var(--accent)',
                                }}
                            >
                                <Bot className="w-3 h-3" />
                            </div>
                        )}
                        <div
                            className="max-w-[85%] px-3 py-2 rounded-xl text-sm leading-relaxed whitespace-pre-line"
                            style={
                                msg.type === 'user'
                                    ? { background: 'var(--button-bg)', color: '#fff' }
                                    : {
                                          background: 'var(--surface-2)',
                                          color: 'var(--text)',
                                          border: '1px solid var(--border)',
                                      }
                            }
                        >
                            {renderText(msg.text)}
                        </div>
                    </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                    <div className="flex items-end gap-2">
                        <div
                            className="w-5 h-5 rounded-md shrink-0 flex items-center justify-center"
                            style={{
                                background: 'rgba(var(--accent-rgb),0.1)',
                                border: '1px solid rgba(var(--accent-rgb),0.2)',
                                color: 'var(--accent)',
                            }}
                        >
                            <Bot className="w-3 h-3" />
                        </div>
                        <div
                            className="px-3 py-2.5 rounded-xl flex gap-1 items-center"
                            style={{
                                background: 'var(--surface-2)',
                                border: '1px solid var(--border)',
                            }}
                        >
                            {[0, 150, 300].map((d) => (
                                <span
                                    key={d}
                                    className="w-1.5 h-1.5 rounded-full animate-bounce"
                                    style={{
                                        background: 'rgba(var(--accent-rgb),0.7)',
                                        animationDelay: `${d}ms`,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Suggestions */}
            {showSuggestions && phase === 'smart_chat' && !isTyping && (
                <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                    {SMART_SUGGESTIONS.map((s) => (
                        <button
                            key={s}
                            onClick={() => {
                                setShowSuggestions(false);
                                handleSend(s);
                            }}
                            className="text-xs px-2.5 py-1 rounded-pill transition-colors duration-150"
                            style={{
                                background: 'var(--surface-2)',
                                border: '1px solid var(--border)',
                                color: 'var(--muted)',
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.4)';
                                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                                (e.currentTarget as HTMLElement).style.color = 'var(--muted)';
                            }}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            )}

            {/* Input */}
            <div
                className="px-3 py-3 border-t shrink-0"
                style={{ borderColor: 'var(--border)' }}
            >
                <div
                    className="flex items-center gap-2 rounded-xl px-3 py-1.5"
                    style={{
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                    }}
                >
                    <label htmlFor="chat-user-input" className="sr-only">
                        Type a message for Mohammad&apos;s assistant
                    </label>
                    <input
                        id="chat-user-input"
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                            phase === 'collect_name'
                                ? 'Enter your name to start...'
                                : 'Ask about his stack, projects...'
                        }
                        className="flex-1 bg-transparent border-none focus:outline-none text-sm py-1.5"
                        style={{ color: 'var(--text)' }}
                        readOnly={isTyping}
                        autoComplete="off"
                    />
                    <button
                        onClick={() => handleSend()}
                        disabled={!inputValue.trim() || isTyping}
                        aria-label="Send message"
                        className="w-8 h-8 flex items-center justify-center rounded-pill transition-colors duration-150"
                        style={
                            inputValue.trim() && !isTyping
                                ? { background: 'var(--button-bg)', color: '#fff' }
                                : {
                                      background: 'var(--surface)',
                                      color: 'var(--muted)',
                                      opacity: 0.5,
                                      cursor: 'not-allowed',
                                  }
                        }
                    >
                        <Send className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Main Contact Section ─────────────────────────────────────────────────────
export default function ChatContact() {
    const [chatOpen, setChatOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const panel = useRef<HTMLDivElement>(null);
    const opener = useRef<HTMLButtonElement | null>(null);

    function openChat(button: HTMLButtonElement) {
        opener.current = button;
        setChatOpen(true);
    }

    function closeChat() {
        setChatOpen(false);
        opener.current?.focus({ preventScroll: true });
    }

    useEffect(() => {
        if (!chatOpen) return;
        const frame = requestAnimationFrame(() => {
            panel.current?.querySelector('input')?.focus({ preventScroll: true });
        });
        return () => cancelAnimationFrame(frame);
    }, [chatOpen]);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback
        }
    };

    const socialLinks = [
        { name: 'GitHub', icon: Github, url: personalInfo.social.github, label: 'GitHub profile' },
        { name: 'LinkedIn', icon: Linkedin, url: personalInfo.social.linkedin, label: 'LinkedIn profile' },
        { name: 'Twitter', icon: Twitter, url: personalInfo.social.twitter, label: 'Twitter / X profile' },
    ];

    return (
        <>
            <div
                ref={panel}
                id="chat-panel"
                aria-label="AI Chat Panel"
                role="dialog"
                aria-hidden={!chatOpen}
                inert={!chatOpen}
                className="chat-panel fixed z-30 bottom-8 right-8"
                onKeyDown={event => {
                    if (event.key === 'Escape') closeChat();
                }}
            >
                <ChatPanel onClose={closeChat} />
            </div>

            <section id="contact" className="section-py">
                <div className="container-portfolio">
                    <h2 className="section-heading mb-8">Contact</h2>
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                        <a href={`mailto:${personalInfo.email}`} className="text-xl md:text-3xl font-semibold tracking-tight">
                            {personalInfo.email}
                        </a>
                        <button onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'}
                            className="inline-flex items-center gap-2 text-sm">
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                            <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
                        </button>
                    </div>
                    <div className="contact-links flex flex-wrap items-center gap-x-6 gap-y-2">
                        {socialLinks.map(({ name, url, label, icon: Icon }) => (
                            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
                                <Icon size={16} /> {name}
                            </a>
                        ))}
                        <a href="/resume.pdf" download>
                            <Download size={16} /> Résumé
                        </a>
                        <button aria-controls="chat-panel" aria-expanded={chatOpen}
                            onClick={event => chatOpen ? closeChat() : openChat(event.currentTarget)}>
                            <MessageSquare size={16} /> {chatOpen ? 'Close chat' : 'Ask my assistant'}
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}

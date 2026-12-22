'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { personalInfo, projects, otherProjects } from '@/data/portfolio';
import {
    Send, Bot, X, MessageSquare,
    Github, Linkedin, Download,
    Copy, Check
} from 'lucide-react';
import { handleChatMessage } from '@/lib/chatbot';

type ChatMessage = { role: 'user' | 'assistant'; content: string; fallback?: boolean };

const suggestions = [
    'Compare Veytraq and Curated Commerce',
    'Which projects use PostgreSQL?',
    'What does he do in his current role?',
    'How do I contact him?',
];

const destinations = [
    ...Object.values(personalInfo.social),
    ...[...projects, ...otherProjects].flatMap(project => [project.demoUrl, project.githubUrl]),
    '/resume.pdf',
];

function renderText(text: string) {
    return text.split(/(\*\*|https?:\/\/[^\s<>"')\]]+|\/resume\.pdf|[\w.+-]+@[\w.-]+)/g).map((part, i, parts) => {
        if (part === '**') return null;
        const url = part.replace(/[.,!?]+$/, '');
        if (destinations.includes(url) || url === personalInfo.email) {
            return (
                <span key={i}>
                    <a className="underline" href={url === personalInfo.email ? 'mailto:' + url : url}
                        target="_blank" rel="noopener noreferrer">{url}</a>
                    {part.slice(url.length)}
                </span>
            );
        }
        return parts[i - 1] === '**' && parts[i + 1] === '**' ? <strong key={i}>{part}</strong> : part;
    });
}

function ChatPanel({ onClose, aiEnabled }: { onClose: () => void; aiEnabled: boolean }) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesRef = useRef<HTMLDivElement>(null);
    const pending = useRef<AbortController | null>(null);

    useEffect(() => () => pending.current?.abort(), []);

    useEffect(() => {
        const log = messagesRef.current;
        if (!log) return;
        const last = log.lastElementChild;
        if (last) {
            const offset = last.getBoundingClientRect().top - log.getBoundingClientRect().top;
            log.scrollTop += offset - 12;
        }
    }, [messages, isTyping]);

    async function handleSend(text = inputValue) {
        const question = text.trim();
        if (!question || pending.current) return;

        const history: ChatMessage[] = [...messages, { role: 'user', content: question }];
        setMessages(history);
        setInputValue('');
        let answer = '';
        if (aiEnabled) {
            const controller = new AbortController();
            pending.current = controller;
            setIsTyping(true);
            const timer = setTimeout(() => controller.abort(), 15000);
            try {
                const response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(history.slice(-9).map(({ role, content }) => ({
                        role, content: content.slice(0, 2400),
                    }))),
                    signal: controller.signal,
                });
                if (response.ok) answer = (await response.json()).text;
            } catch {
                // Network failures use the same portfolio lookup as offline mode.
            } finally {
                clearTimeout(timer);
                pending.current = null;
                setIsTyping(false);
            }
        }
        const questions = messages.filter(message => message.role === 'user').map(message => message.content);
        setMessages([...history, {
            role: 'assistant',
            content: answer || handleChatMessage(question, undefined, questions),
            fallback: aiEnabled && !answer,
        }]);
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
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
                        {aiEnabled ? 'Powered by OpenAI' : 'Portfolio guide'}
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
                role="log"
                aria-label="Conversation"
            >
                {!messages.length && (
                    <div className="space-y-3 text-sm">
                        <p>Ask me about Mohammad’s projects, skills or experience.</p>
                        {aiEnabled && <p className="text-xs text-muted">Messages are sent to OpenAI. Please leave out sensitive details.</p>}
                        {suggestions.map(question => (
                            <button key={question} className="block text-left text-accent py-1.5 hover:underline"
                                onClick={() => handleSend(question)}>{question}</button>
                        ))}
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                    >
                        {msg.role === 'assistant' && (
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
                            className="max-w-[85%] px-3 py-2 rounded-xl text-sm leading-relaxed whitespace-pre-line [overflow-wrap:anywhere]"
                            style={
                                msg.role === 'user'
                                    ? { background: 'var(--button-bg)', color: '#fff' }
                                    : {
                                          background: 'var(--surface-2)',
                                          color: 'var(--text)',
                                          border: '1px solid var(--border)',
                                      }
                            }
                        >
                            {msg.fallback && <p className="text-xs mb-2 text-muted">OpenAI unavailable · Local answer</p>}
                            {msg.role === 'user' ? msg.content : renderText(msg.content)}
                        </div>
                    </div>
                ))}

                {isTyping && <p className="text-sm text-muted" role="status">Looking through the portfolio…</p>}
            </div>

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
                        placeholder="Ask a question…"
                        maxLength={800}
                        className="min-w-0 flex-1 bg-transparent border-none text-base py-1.5"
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
export default function ChatContact({ aiEnabled }: { aiEnabled: boolean }) {
    const [chatOpen, setChatOpen] = useState(false);
    const [copyStatus, setCopyStatus] = useState('Copy');
    const copyTimer = useRef<ReturnType<typeof setTimeout>>();
    useEffect(() => () => clearTimeout(copyTimer.current), []);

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
            setCopyStatus('Copied');
        } catch {
            setCopyStatus('Copy failed');
        }
        clearTimeout(copyTimer.current);
        copyTimer.current = setTimeout(() => setCopyStatus('Copy'), 2200);
    };

    const socialLinks = [
        { name: 'GitHub', icon: Github, url: personalInfo.social.github, label: 'GitHub profile' },
        { name: 'LinkedIn', icon: Linkedin, url: personalInfo.social.linkedin, label: 'LinkedIn profile' },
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
                <ChatPanel onClose={closeChat} aiEnabled={aiEnabled} />
            </div>

            <section id="contact" className="section-py">
                <div className="container-portfolio contact-layout">
                    <h2 className="section-heading">Contact</h2>
                    <div>
                        <div className="contact-email">
                            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                            <button onClick={copyEmail} aria-label="Copy email address">
                                {copyStatus === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
                                <span aria-live="polite">{copyStatus}</span>
                            </button>
                        </div>
                        <div className="contact-links">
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
                </div>
            </section>
        </>
    );
}

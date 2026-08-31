import { useEffect, useRef, useState } from "react";
import { aiApi } from "../lib/api";
import { CONFIG } from "../config";
import { useThemeContext } from "../context/ThemeContext";
import { useBooking } from "../context/BookingContext";

const STORAGE_KEY = "moldrivo_chat_history";
const WELCOME = "👋 Hello!\n\nWelcome to Moldrivo.\n\nHow can I help you build your next digital experience today?";

const CHIPS = [
  { label: "Website", msg: "I need a Website" },
  { label: "AI Agent", msg: "I want an AI Agent" },
  { label: "Pricing", msg: "What is your Pricing?" },
  { label: "Portfolio", msg: "Show Portfolio" },
  { label: "Book Meeting", msg: "Let's Book a Meeting" },
];

function parseMarkdown(text) {
  let html = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  html = html.replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>");
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/^\* (.*$)/gim, "<ul><li>$1</li></ul>");
  html = html.replace(/<\/ul>\n<ul>/g, "");
  html = html.replace(/\n/g, "<br>");
  return html;
}

const ERROR_MSG = "Sorry, AI is currently unavailable. Please try again later or contact us via email.";

function loadHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {
    console.warn("Could not load from localStorage");
  }
  return [{ role: "model", text: WELCOME }];
}

function Message({ msg, openBooking }) {
  let text = msg.text;
  let showCTA = false;
  if (text.includes("[SHOW_CTA]")) {
    showCTA = true;
    text = text.replace("[SHOW_CTA]", "").trim();
  }
  return (
    <div className={`message ${msg.role}`}>
      <div dangerouslySetInnerHTML={{ __html: parseMarkdown(text) }} />
      {showCTA && msg.role === "ai" && (
        <div className="action-buttons">
          <button className="btn-cta primary" onClick={openBooking}>📅 Book a Free Consultation</button>
          <button className="btn-cta" onClick={() => window.open(CONFIG.URLS.whatsapp, "_blank")}>📱 Continue on WhatsApp</button>
          <button className="btn-cta" onClick={() => { window.location.href = CONFIG.URLS.email; }}>📧 Send Details via Email</button>
        </div>
      )}
    </div>
  );
}

export function ChatWidget() {
  const { applyTheme, isDark } = useThemeContext();
  const { openBooking } = useBooking();
  const [open, setOpen] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(null);
  const messagesRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  useEffect(() => {
    if (!history) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.warn("Could not save to localStorage");
    }
  }, [history]);

  useEffect(() => {
    setTimeout(() => {
      if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }, 50);
  }, [history, waiting]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current && inputRef.current.focus(), 100);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const adjustInputHeight = (el) => {
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 100) + "px";
  };

  const sendMessage = async (raw) => {
    const text = raw.trim();
    if (!text || waiting) return;
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";

    const nextHistory = [...history, { role: "user", text }];
    setHistory(nextHistory);
    setWaiting(true);

    try {
      const responseText = await aiApi.sendMessage(nextHistory);
      setHistory((prev) => [...prev, { role: "model", text: responseText }]);
    } catch (error) {
      setHistory((prev) => [...prev, { role: "model", text: ERROR_MSG }]);
    } finally {
      setWaiting(false);
    }
  };

  const onChip = (msg) => {
    if (waiting) return;
    setInput(msg);
    sendMessage(msg);
  };

  const clearChat = () => {
    if (window.confirm("Are you sure you want to clear the chat history?")) {
      setHistory([{ role: "model", text: WELCOME }]);
    }
  };

  const downloadChat = () => {
    if (!history || history.length === 0) return alert("Chat is empty.");
    let txt = "Moldrivo AI Chat History\n\n";
    history.forEach((msg) => {
      const role = msg.role === "user" ? "You" : "Moldrivo AI";
      txt += `${role}:\n${msg.text.replace("[SHOW_CTA]", "").trim()}\n\n`;
    });
    const blob = new Blob([txt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Moldrivo_Chat.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const sendDisabled = input.trim() === "" || waiting;

  return (
    <div id="moldrivo-widget-container">
      <div id="moldrivo-chat-window" className={open ? "" : "hidden"}>
        <div className="chat-header">
          <div className="header-info">
            <div className="avatar-container">
              <div className="avatar-pulse"></div>
              <img src="https://ui-avatars.com/api/?name=AI&background=2E8BFF&color=fff&rounded=true" alt="AI Avatar" className="avatar" />
            </div>
            <div className="header-text">
              <h3>Moldrivo AI</h3>
              <span className="status"><span className="dot"></span> Online</span>
            </div>
          </div>
          <div className="header-actions">
            <button id="theme-toggle" title="Toggle Theme" onClick={() => applyTheme(isDark ? "light" : "dark")}>🌓</button>
            <button id="clear-chat" title="Clear Chat" onClick={clearChat}>🗑️</button>
            <button id="download-chat" title="Download Chat" onClick={downloadChat}>📥</button>
            <button id="minimize-chat" title="Minimize" onClick={() => setOpen(false)}>🗕</button>
            <button id="close-chat" title="Close" onClick={() => setOpen(false)}>✕</button>
          </div>
        </div>
        <div id="chat-messages" className="chat-messages" ref={messagesRef}>
          {history && history.map((msg, i) => <Message key={i} msg={msg} openBooking={openBooking} />)}
          {waiting && (
            <div className="message ai">
              <div className="typing-indicator"><span></span><span></span><span></span></div>
            </div>
          )}
        </div>
        <div id="chat-chips" className="chat-chips">
          {CHIPS.map((c) => (
            <button key={c.label} className="chip" onClick={() => onChip(c.msg)}>{c.label}</button>
          ))}
        </div>
        <div className="chat-input-container">
          <textarea
            id="chat-input"
            ref={inputRef}
            placeholder="Type a message... (Shift+Enter for new line)"
            rows="1"
            value={input}
            onChange={(e) => { setInput(e.target.value); adjustInputHeight(e.target); }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (!sendDisabled) sendMessage(input);
              }
            }}
          ></textarea>
          <button id="send-btn" disabled={sendDisabled} onClick={() => sendMessage(input)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </div>
      </div>
      <button id="moldrivo-fab" className={open ? "hidden" : ""} onClick={() => setOpen(true)} aria-label="Open AI chat">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      </button>
    </div>
  );
}
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, MessageCircleMore, Send, Sparkles, Zap } from "lucide-react";
import MessageList from "./components/MessageList";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");
const REFRESH_INTERVAL = 3000;
const MAX_LENGTH = 500;

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [deletingMessageId, setDeletingMessageId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const inputRef = useRef(null);
  const deletedMessageIdsRef = useRef(new Set());

  const fetchMessages = useCallback(async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const response = await fetch(`${API_URL}/messages`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not load messages.");
      setMessages((result.messages || []).filter((item) => !deletedMessageIdsRef.current.has(item._id)));
      setError("");
    } catch (err) {
      setError(err.message || "Unable to connect to Drop. Check that the backend is running.");
    } finally {
      if (showLoader) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages(true);
    const intervalId = window.setInterval(() => fetchMessages(false), REFRESH_INTERVAL);
    return () => window.clearInterval(intervalId);
  }, [fetchMessages]);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanMessage = message.trim();

    if (!cleanMessage) {
      setNotice("Write something before sending.");
      inputRef.current?.focus();
      return;
    }
    if (cleanMessage.length > MAX_LENGTH) return;

    setSending(true);
    setNotice("");
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanMessage }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Your message could not be sent.");

      setMessage("");
      setMessages((current) => [result.data, ...current.filter((item) => item._id !== result.data._id)].slice(0, 100));
      setNotice("Your message is live!");
      inputRef.current?.focus();
      window.setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setNotice(err.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  async function handleDelete(messageId) {
    if (!window.confirm("Delete this message? This cannot be undone.")) return;

    setDeletingMessageId(messageId);
    setNotice("");
    try {
      const response = await fetch(`${API_URL}/messages/${messageId}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "The message could not be deleted.");

      deletedMessageIdsRef.current.add(messageId);
      setMessages((current) => current.filter((item) => item._id !== messageId));
      setNotice("Message deleted.");
      window.setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setNotice(err.message || "Something went wrong. Please try again.");
    } finally {
      setDeletingMessageId(null);
    }
  }

  const isSuccessNotice = notice === "Your message is live!" || notice === "Message deleted.";

  return (
    <main className="page-shell">
      <div className="decoration decoration-top" />
      <div className="decoration decoration-bottom" />
      <div className="decoration decoration-dot-top" />
      <div className="decoration decoration-dot-bottom" />

      <div className="app-container">
        <header className="hero">
          <div className="brand-mark" aria-hidden="true">
            <MessageCircleMore size={72} strokeWidth={1.8} />
            <span className="brand-spark spark-one">✦</span>
            <span className="brand-spark spark-two">✦</span>
          </div>
          <h1>Drop<span>.</span></h1>
          <p className="tagline">Type something. It will be saved and shown here!</p>
          <div className="tagline-underline" />
        </header>

        <form className="composer" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="message-input">Your message</label>
          <input
            ref={inputRef}
            id="message-input"
            type="text"
            placeholder="Type your message here..."
            value={message}
            maxLength={MAX_LENGTH}
            onChange={(event) => setMessage(event.target.value)}
            disabled={sending}
            autoComplete="off"
          />
          <div className="composer-meta">
            <span className={message.length > 450 ? "count count-warning" : "count"}>{message.length}/{MAX_LENGTH}</span>
          </div>
          <button type="submit" className="send-button" disabled={sending || !message.trim()}>
            {sending ? <span className="button-spinner" /> : <Send size={20} />}
            <span>{sending ? "Sending" : "Send"}</span>
            {!sending && <ArrowUpRight className="send-arrow" size={16} />}
          </button>
        </form>

        <div className="feedback-slot" aria-live="polite">
          {notice && <span className={isSuccessNotice ? "feedback success" : "feedback"}>{isSuccessNotice && <Check size={14} />}{notice}</span>}
        </div>

        <section className="feed-section">
          <div className="section-heading">
            <div className="section-title">
              <span className="bolt-icon"><Zap size={25} fill="currentColor" /></span>
              <div>
                <h2>Latest Messages</h2>
                <p>A little corner for your thoughts</p>
              </div>
            </div>
            <div className="live-pill"><span /> Live</div>
          </div>

          <MessageList
            messages={messages}
            loading={loading}
            error={error}
            onRetry={() => fetchMessages(true)}
            onDelete={handleDelete}
            deletingMessageId={deletingMessageId}
          />
          {error && messages.length > 0 && <p className="subtle-error">{error} — trying again automatically.</p>}
        </section>

        <footer className="footer">
          <span className="footer-line" />
          <span>Made with <span className="heart">♥</span></span>
          <span className="footer-line" />
        </footer>

        <div className="bottom-note"><Sparkles size={14} /> Drop a thought. Make someone smile.</div>
      </div>
    </main>
  );
}

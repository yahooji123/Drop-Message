import React from "react";
import { Clock3, Star, Trash2 } from "lucide-react";

function formatTime(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Just now";

  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (seconds < 45) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min${Math.floor(seconds / 60) === 1 ? "" : "s"} ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr${Math.floor(seconds / 3600) === 1 ? "" : "s"} ago`;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

export default function MessageList({ messages, loading, error, onRetry, onDelete, deletingMessageId }) {
  if (loading && messages.length === 0) {
    return <div className="state-card"><span className="spinner" /> Loading messages…</div>;
  }

  if (error && messages.length === 0) {
    return (
      <div className="state-card error-state">
        <p>{error}</p>
        <button className="retry-button" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="state-card empty-state">
        <span className="empty-icon">✦</span>
        <strong>It’s quiet here…</strong>
        <span>Be the first to drop a message.</span>
      </div>
    );
  }

  return (
    <ul className="message-list" aria-live="polite">
      {messages.map((message, index) => (
        <li className="message-card" key={message._id}>
          <div className="message-leading">
            {index === 0 ? <Star size={19} fill="currentColor" /> : null}
          </div>
          <p>{message.text}</p>
          <span className="message-time" title={new Date(message.createdAt).toLocaleString()}>
            <Clock3 size={15} />
            {formatTime(message.createdAt)}
          </span>
          <button
            type="button"
            className="delete-message-button"
            aria-label={`Delete message: ${message.text}`}
            title="Delete message"
            disabled={Boolean(deletingMessageId)}
            onClick={() => onDelete(message._id)}
          >
            <Trash2 size={17} />
          </button>
        </li>
      ))}
    </ul>
  );
}

import { useState, useRef } from "react";
import { shortenAddress } from "../utils/stellar";

export default function BalanceCard({ publicKey, balance, loading, error, onRefresh }) {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
  };
  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  const copyAddr = () => {
    navigator.clipboard.writeText(publicKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const usd = balance ? (parseFloat(balance) * 0.11).toFixed(2) : null;

  return (
    <div
      className="glass-card balance-card"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="bal-eyebrow">XLM Balance</div>

      {loading ? (
        <div className="bal-loading">
          <span className="spin" />
          Fetching balance...
        </div>
      ) : error ? (
        <div className="bal-error">{error}</div>
      ) : (
        <>
          <div className="bal-number">
            {balance ?? "—"}
            <span className="bal-unit">XLM</span>
          </div>
          {usd && <div className="bal-usd">~ ${usd} USD (estimated)</div>}
        </>
      )}

      {publicKey && (
        <div className="addr-row">
          <span>{shortenAddress(publicKey)}</span>
          <button className="copy-btn" onClick={copyAddr}>
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      )}

      <div className="bal-actions">
        <button
          className="btn btn-glass btn-sm"
          onClick={onRefresh}
          disabled={loading}
          style={{ flex: 1 }}
        >
          {loading ? "..." : "Refresh"}
        </button>
        <a
          href={`https://testnet.stellarchain.io/accounts/${publicKey}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-glass btn-sm"
          style={{ flex: 1 }}
        >
          Explorer
        </a>
      </div>
    </div>
  );
}
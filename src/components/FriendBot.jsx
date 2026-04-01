import { useState, useRef } from "react";
import { fundWithFriendbot } from "../utils/stellar";

export default function FriendBot({ publicKey, onFunded }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const rotateX = (((e.clientY - rect.top) / rect.height) - 0.5) * -6;
    const rotateY = (((e.clientX - rect.left) / rect.width) - 0.5) * 6;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
  };
  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  const fund = async () => {
    setLoading(true);
    setResult(null);
    try {
      await fundWithFriendbot(publicKey);
      setResult({ ok: true, msg: "10,000 XLM funded to your account." });
      setTimeout(onFunded, 1500);
    } catch (e) {
      setResult({ ok: false, msg: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="glass-card faucet-card"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="faucet-head">
        <div className="faucet-icon">
          <svg viewBox="0 0 24 24">
            <path d="M12 2 C12 2 5 10 5 14.5 A7 7 0 0 0 19 14.5 C19 10 12 2 12 2Z" />
          </svg>
        </div>
        <span className="faucet-title">Testnet Faucet</span>
      </div>

      <p className="faucet-desc">
        Need testnet XLM? Fund your account with 10,000 XLM
        via Stellar Friendbot — free, testnet only.
      </p>

      <button
        className="btn btn-gold btn-full"
        onClick={fund}
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spin" style={{ width: 16, height: 16, borderTopColor: "#03050e" }} />
            Requesting...
          </>
        ) : (
          "Fund via Friendbot"
        )}
      </button>

      {result && (
        <div className={`faucet-msg ${result.ok ? "ok" : "err"}`}>
          {result.msg}
        </div>
      )}
    </div>
  );
}
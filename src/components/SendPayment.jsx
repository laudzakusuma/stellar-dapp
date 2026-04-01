import { useState } from "react";
import { sendXLM } from "../utils/stellar";

export default function SendPayment({
  publicKey, balance, signTransaction,
  onSuccess, onError, txResult, onClearResult,
}) {
  const [dest, setDest] = useState("");
  const [amount, setAmount] = useState("");
  const [memo, setMemo] = useState("");
  const [sending, setSending] = useState(false);
  const [valErr, setValErr] = useState("");

  const validate = () => {
    if (!dest.trim()) return "Destination address is required.";
    if (dest.trim().length !== 56 || !dest.trim().startsWith("G"))
      return "Invalid Stellar address. Must start with G and be 56 characters.";
    if (dest.trim() === publicKey) return "Cannot send to your own address.";
    if (!amount || parseFloat(amount) <= 0) return "Enter a valid amount greater than zero.";
    if (balance && parseFloat(amount) > parseFloat(balance) - 1)
      return `Max sendable: ${(parseFloat(balance) - 1).toFixed(4)} XLM (1 XLM reserve required).`;
    return null;
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setValErr(err); return; }
    setValErr("");
    setSending(true);
    onClearResult();
    try {
      const result = await sendXLM({
        sourcePublicKey: publicKey,
        destinationPublicKey: dest.trim(),
        amount: amount.trim(),
        memo: memo.trim(),
        signTransaction,
      });
      onSuccess(result);
      setDest(""); setAmount(""); setMemo("");
    } catch (e) {
      onError(e.message || "Transaction failed.");
    } finally {
      setSending(false);
    }
  };

  const setMax = () => {
    if (balance) setAmount(Math.max(0, parseFloat(balance) - 1).toFixed(4));
  };

  return (
    <div className="tab-body">
      <div className="panel-title">Send XLM</div>

      <form onSubmit={handleSend}>
        <div className="field">
          <label className="f-label">Destination Address</label>
          <input
            className="f-input"
            type="text"
            placeholder="G... (56 characters)"
            value={dest}
            onChange={(e) => { setDest(e.target.value); setValErr(""); }}
            disabled={sending}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <div className="field">
          <label className="f-label">Amount</label>
          <div className="amount-wrap">
            <input
              className="f-input"
              type="number"
              placeholder="0.0000"
              min="0.0000001"
              step="any"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setValErr(""); }}
              disabled={sending}
            />
            <span className="amount-tag">XLM</span>
          </div>
          <div className="f-sub">
            <span className="f-hint">
              Available: {balance ?? "—"} XLM &nbsp;(1 XLM minimum reserve)
            </span>
            <button type="button" className="max-btn" onClick={setMax}>MAX</button>
          </div>
        </div>

        <div className="field">
          <label className="f-label">
            Memo &nbsp;<span style={{ fontWeight: 400, opacity: 0.5, textTransform: "none", letterSpacing: 0 }}>optional</span>
          </label>
          <input
            className="f-input"
            type="text"
            placeholder="Payment note..."
            maxLength={28}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            disabled={sending}
          />
          <div className="f-sub">
            <span className="f-hint">{memo.length} / 28 characters</span>
          </div>
        </div>

        {valErr && <div className="val-err">{valErr}</div>}

        <button
          type="submit"
          className="btn btn-primary btn-full btn-lg"
          disabled={sending || !dest || !amount}
          style={{ marginTop: 8 }}
        >
          {sending ? (
            <>
              <span className="spin" style={{ width: 18, height: 18, borderTopColor: "#fff" }} />
              Broadcasting Transaction...
            </>
          ) : (
            "Send XLM"
          )}
        </button>
      </form>

      {txResult && (
        <div className={`tx-result ${txResult.success ? "ok" : "err"}`}>
          <div className="tx-result-head">
            <div className="res-icon">{txResult.success ? "+" : "x"}</div>
            <span className="res-title">
              {txResult.success ? "Transaction Confirmed" : "Transaction Failed"}
            </span>
            <button className="res-close" onClick={onClearResult}>x</button>
          </div>

          {txResult.success && txResult.hash && (
            <>
              <div className="hash-lbl">Transaction Hash</div>
              <div className="hash-val">
                <a
                  href={`https://testnet.stellarchain.io/transactions/${txResult.hash}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {txResult.hash}
                </a>
              </div>
            </>
          )}

          {!txResult.success && txResult.error && (
            <div style={{ fontSize: "0.82rem", color: "var(--red)", marginTop: 6 }}>
              {txResult.error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
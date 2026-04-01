import { shortenAddress } from "../utils/stellar";

export default function Header({ publicKey, connecting, onConnect, onDisconnect, walletError }) {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <ellipse cx="12" cy="12" rx="10" ry="4.5" />
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
          </svg>
        </div>
        <span className="logo-name">STELLAR ORBIT</span>
        <span className="logo-badge">Testnet</span>
      </div>

      <div className="header-right">
        {publicKey ? (
          <>
            <div className="wallet-chip">
              <span className="status-dot" />
              {shortenAddress(publicKey)}
            </div>
            <button className="btn btn-glass btn-sm" onClick={onDisconnect}>
              Disconnect
            </button>
          </>
        ) : (
          <button className="btn btn-primary btn-sm" onClick={onConnect} disabled={connecting}>
            {connecting ? "Connecting..." : "Connect Wallet"}
          </button>
        )}
      </div>
    </header>
  );
}
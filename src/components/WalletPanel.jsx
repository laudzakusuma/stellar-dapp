export default function WalletPanel({ freighterInstalled, connecting, walletError, onConnect }) {
  return (
    <div className="landing">
      <div className="hero-sphere-wrap">
        <div className="sphere-body" />
        <div className="orbit-ring-wrap">
          <div className="orbit-dot" />
        </div>
        <div className="orbit-ring-wrap-2">
          <div className="orbit-dot-2" />
        </div>
      </div>

      <h1>
        SEND <span className="h1-cyan">XLM</span><br />
        ON <span className="h1-gold">STELLAR</span>
      </h1>

      <p className="landing-sub">
        Connect your Freighter wallet to send payments, check balances,
        and explore your transaction history on the Stellar testnet.
      </p>

      {!freighterInstalled ? (
        <>
          <a
            href="https://www.freighter.app"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-lg"
          >
            Install Freighter Wallet
          </a>
          <p className="install-note">
            Already installed?{" "}
            <a href="#" onClick={(e) => { e.preventDefault(); window.location.reload(); }}>
              Reload the page
            </a>
          </p>
        </>
      ) : (
        <button
          className="btn btn-primary btn-lg"
          onClick={onConnect}
          disabled={connecting}
        >
          {connecting ? (
            <>
              <span className="spin" style={{ width: 17, height: 17, borderTopColor: "#fff" }} />
              Connecting...
            </>
          ) : (
            "Connect Freighter Wallet"
          )}
        </button>
      )}

      {walletError && <div className="err-banner">{walletError}</div>}

      <div className="feature-row">
        <div className="feature-chip">
          <span className="pip" />
          Instant Payments
        </div>
        <div className="feature-chip">
          <span className="pip pip-gold" />
          Non-Custodial
        </div>
        <div className="feature-chip">
          <span className="pip pip-green" />
          Testnet Safe
        </div>
      </div>
    </div>
  );
}
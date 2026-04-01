import { useState, useEffect, useCallback } from "react";
import { useFreighter } from "./hooks/useFreighter";
import { fetchBalance, fetchTransactions } from "./utils/stellar";
import Header from "./components/Header";
import WalletPanel from "./components/WalletPanel";
import BalanceCard from "./components/BalanceCard";
import SendPayment from "./components/SendPayment";
import TxHistory from "./components/TxHistory";
import FriendBot from "./components/FriendBot";
import "./App.css";

export default function App() {
  const { publicKey, connecting, error: walletError, freighterInstalled, connect, disconnect, signTransaction } = useFreighter();

  const [balance, setBalance] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [balanceError, setBalanceError] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [txLoading, setTxLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("send");
  const [lastTxResult, setLastTxResult] = useState(null);

  const refreshBalance = useCallback(async () => {
    if (!publicKey) return;
    setBalanceLoading(true); setBalanceError(null);
    try { setBalance(await fetchBalance(publicKey)); }
    catch (e) { setBalanceError(e.message); setBalance(null); }
    finally { setBalanceLoading(false); }
  }, [publicKey]);

  const refreshHistory = useCallback(async () => {
    if (!publicKey) return;
    setTxLoading(true);
    try { setTransactions(await fetchTransactions(publicKey, 8)); }
    catch { setTransactions([]); }
    finally { setTxLoading(false); }
  }, [publicKey]);

  useEffect(() => {
    if (publicKey) { refreshBalance(); refreshHistory(); }
    else { setBalance(null); setBalanceError(null); setTransactions([]); setLastTxResult(null); }
  }, [publicKey, refreshBalance, refreshHistory]);

  const handleTxSuccess = useCallback((result) => {
    setLastTxResult({ success: true, hash: result.hash });
    setTimeout(() => { refreshBalance(); refreshHistory(); }, 2000);
  }, [refreshBalance, refreshHistory]);

  return (
    <div className="app">
      <div className="bg-scene">
        <div className="bg-grid" />
        <div className="aurora-1" />
        <div className="aurora-2" />
        <div className="aurora-3" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <Header
        publicKey={publicKey}
        connecting={connecting}
        onConnect={connect}
        onDisconnect={disconnect}
        walletError={walletError}
      />

      <main className="main-content">
        {!publicKey ? (
          <WalletPanel
            freighterInstalled={freighterInstalled}
            connecting={connecting}
            walletError={walletError}
            onConnect={connect}
          />
        ) : (
          <div className="dashboard">
            <div className="dashboard-left">
              <BalanceCard
                publicKey={publicKey}
                balance={balance}
                loading={balanceLoading}
                error={balanceError}
                onRefresh={refreshBalance}
              />
              <FriendBot publicKey={publicKey} onFunded={refreshBalance} />
            </div>

            <div className="dashboard-right">
              <div className="tab-shell">
                <div className="tab-bar">
                  <button
                    className={`tab-btn ${activeTab === "send" ? "active" : ""}`}
                    onClick={() => setActiveTab("send")}
                  >
                    <span className="t-pip" />
                    Send XLM
                  </button>
                  <button
                    className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
                    onClick={() => setActiveTab("history")}
                  >
                    <span className="t-pip" />
                    History
                  </button>
                </div>

                {activeTab === "send" && (
                  <SendPayment
                    publicKey={publicKey}
                    balance={balance}
                    signTransaction={signTransaction}
                    onSuccess={handleTxSuccess}
                    onError={(msg) => setLastTxResult({ success: false, error: msg })}
                    txResult={lastTxResult}
                    onClearResult={() => setLastTxResult(null)}
                  />
                )}
                {activeTab === "history" && (
                  <TxHistory
                    transactions={transactions}
                    loading={txLoading}
                    onRefresh={refreshHistory}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <span>Stellar Orbit</span>
        <span className="sep">|</span>
        <span>Testnet Only</span>
        <span className="sep">|</span>
        <a href="https://testnet.stellarchain.io" target="_blank" rel="noreferrer">
          Block Explorer
        </a>
        <span className="sep">|</span>
        <a href="https://www.freighter.app" target="_blank" rel="noreferrer">
          Freighter Wallet
        </a>
      </footer>
    </div>
  );
}
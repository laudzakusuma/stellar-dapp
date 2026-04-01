import { formatDate } from "../utils/stellar";

export default function TxHistory({ transactions, loading, onRefresh }) {
  return (
    <div className="tab-body">
      <div className="hist-top">
        <span className="panel-title" style={{ marginBottom: 0 }}>History</span>
        <button className="btn btn-glass btn-sm" onClick={onRefresh} disabled={loading}>
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <span className="spin" />
          Loading transactions...
        </div>
      ) : transactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-line" />
          No transactions found.
          <br />
          Send your first XLM to get started.
        </div>
      ) : (
        <div className="tx-list">
          {transactions.map((tx) => (
            <div key={tx.hash} className="tx-row">
              <div className={`tx-st ${tx.successful ? "ok" : "fail"}`}>
                {tx.successful ? "+" : "x"}
              </div>
              <div className="tx-info">
                <div className="tx-hash-s">
                  <a
                    href={`https://testnet.stellarchain.io/transactions/${tx.hash}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {tx.hash.slice(0, 18)}...{tx.hash.slice(-8)}
                  </a>
                </div>
                <div className="tx-meta">
                  <span>{formatDate(tx.createdAt)}</span>
                  {tx.memo && <span>Memo: {tx.memo}</span>}
                </div>
              </div>
              <div className="tx-ops">
                {tx.operationCount} op{tx.operationCount !== 1 ? "s" : ""}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
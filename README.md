# Stellar Orbit — XLM Payment dApp

> A premium, production-grade Stellar dApp for wallet management and XLM transactions on testnet.

![Stellar Orbit Banner](screenshots/banner.png)

## Features

- **Freighter Wallet Integration** — Connect & disconnect with one click
- **Real-time XLM Balance** — Auto-fetched on connect, refresh on demand
- **Send XLM Payments** — Full transaction flow with memo support
- **Testnet Faucet** — Fund your account via Stellar Friendbot instantly
- **Transaction History** — View your last 8 transactions with explorer links
- **Transaction Feedback** — Success/failure state with clickable tx hash
- **Explorer Integration** — Every transaction links to Stellar Testnet Explorer
- **Responsive** — Works on desktop and mobile

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | Frontend framework & bundler |
| `@stellar/stellar-sdk` v13 | Transaction building & Horizon API |
| `@stellar/freighter-api` v3 | Wallet connection & signing |
| Google Fonts (Syne + DM Mono) | Premium typography |

## Quick Start

### Prerequisites
- [Node.js](https://nodejs.org) v18+
- [Freighter Wallet](https://www.freighter.app) browser extension installed
- Freighter set to **Testnet** network

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/stellar-orbit.git
cd stellar-orbit

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## How to Use

1. **Install Freighter** — Download the [Freighter wallet](https://www.freighter.app) extension
2. **Switch to Testnet** — In Freighter, go to Settings → Network → Testnet
3. **Connect Wallet** — Click "Connect Freighter Wallet"
4. **Fund Account** — Use the "Fund with Friendbot" button to get 10,000 testnet XLM
5. **Send XLM** — Enter a destination address and amount, click "Send XLM"
6. **View History** — Switch to the "History" tab to see recent transactions

## Project Structure

```
stellar-orbit/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Top navigation bar
│   │   ├── WalletPanel.jsx     # Landing page (not connected)
│   │   ├── BalanceCard.jsx     # XLM balance display
│   │   ├── FriendBot.jsx       # Testnet faucet
│   │   ├── SendPayment.jsx     # Transaction form
│   │   └── TxHistory.jsx       # Transaction history list
│   ├── hooks/
│   │   └── useFreighter.js     # Freighter wallet hook
│   ├── utils/
│   │   └── stellar.js          # Stellar SDK utilities
│   ├── App.jsx                 # Root component & state
│   ├── App.css                 # Global styles
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Security Notes

- **Testnet only** — Never use real XLM with this app
- **Non-custodial** — Private keys never leave your Freighter wallet
- **No backend** — All operations happen directly on-chain
- **Input validation** — Destination addresses are validated before submission

## Screenshots

### Wallet Connect State
![Wallet Connect](screenshots/connect.png)

### Balance Display
![Balance](screenshots/balance.png)

### Successful Transaction
![Transaction](screenshots/transaction.png)

### Transaction Result
![Result](screenshots/result.png)

## Useful Links

- [Stellar Testnet Explorer](https://testnet.stellarchain.io)
- [Freighter Wallet](https://www.freighter.app)
- [Stellar Friendbot](https://friendbot.stellar.org)
- [Stellar Documentation](https://developers.stellar.org)
- [Stellar SDK Docs](https://stellar.github.io/js-stellar-sdk/)

## License

MIT — free to use, modify, and distribute.

---
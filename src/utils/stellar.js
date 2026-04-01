import * as StellarSdk from "@stellar/stellar-sdk";

const HORIZON_URL = "https://horizon-testnet.stellar.org";
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET;

export const server = new StellarSdk.Horizon.Server(HORIZON_URL);

export async function fetchBalance(publicKey) {
  try {
    const account = await server.loadAccount(publicKey);
    const xlmBalance = account.balances.find(
      (b) => b.asset_type === "native"
    );
    return xlmBalance ? parseFloat(xlmBalance.balance).toFixed(4) : "0.0000";
  } catch (err) {
    if (err.response?.status === 404) {
      throw new Error("Account not found. Fund it via Friendbot first.");
    }
    throw new Error("Failed to fetch balance: " + err.message);
  }
}

export async function fundWithFriendbot(publicKey) {
  const resp = await fetch(
    `https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`
  );
  if (!resp.ok) {
    const data = await resp.json();
    if (data?.detail?.includes("already funded")) {
      throw new Error("Account already funded.");
    }
    throw new Error("Friendbot funding failed.");
  }
  return await resp.json();
}

export async function sendXLM({ sourcePublicKey, destinationPublicKey, amount, memo, signTransaction }) {
  // Validate destination
  try {
    StellarSdk.Keypair.fromPublicKey(destinationPublicKey);
  } catch {
    throw new Error("Invalid destination address.");
  }

  const amountFloat = parseFloat(amount);
  if (isNaN(amountFloat) || amountFloat <= 0) {
    throw new Error("Amount must be a positive number.");
  }

  // Check if destination exists; if not, it needs a minimum of 1 XLM (createAccount)
  let destinationExists = true;
  try {
    await server.loadAccount(destinationPublicKey);
  } catch (err) {
    if (err.response?.status === 404) {
      destinationExists = false;
    } else {
      throw new Error("Could not verify destination: " + err.message);
    }
  }

  if (!destinationExists && amountFloat < 1) {
    throw new Error("New accounts require at least 1 XLM to activate.");
  }

  // Load source account
  const sourceAccount = await server.loadAccount(sourcePublicKey);

  // Build transaction
  const txBuilder = new StellarSdk.TransactionBuilder(sourceAccount, {
    fee: StellarSdk.BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  });

  if (destinationExists) {
    txBuilder.addOperation(
      StellarSdk.Operation.payment({
        destination: destinationPublicKey,
        asset: StellarSdk.Asset.native(),
        amount: amountFloat.toFixed(7),
      })
    );
  } else {
    txBuilder.addOperation(
      StellarSdk.Operation.createAccount({
        destination: destinationPublicKey,
        startingBalance: amountFloat.toFixed(7),
      })
    );
  }

  if (memo && memo.trim()) {
    txBuilder.addMemo(StellarSdk.Memo.text(memo.trim().slice(0, 28)));
  }

  txBuilder.setTimeout(180);
  const tx = txBuilder.build();
  const txXDR = tx.toXDR();

  // Sign with Freighter
  const signedXDR = await signTransaction(txXDR, {
    networkPassphrase: NETWORK_PASSPHRASE,
  });

  // Submit
  const signedTx = StellarSdk.TransactionBuilder.fromXDR(
    signedXDR,
    NETWORK_PASSPHRASE
  );

  const result = await server.submitTransaction(signedTx);
  return result;
}

export async function fetchTransactions(publicKey, limit = 10) {
  try {
    const transactions = await server
      .transactions()
      .forAccount(publicKey)
      .limit(limit)
      .order("desc")
      .call();

    return transactions.records.map((tx) => ({
      id: tx.id,
      hash: tx.hash,
      createdAt: tx.created_at,
      operationCount: tx.operation_count,
      memo: tx.memo || null,
      successful: tx.successful,
      feeCharged: tx.fee_charged,
    }));
  } catch {
    return [];
  }
}

export function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-6)}`;
}

export function formatDate(isoString) {
  return new Date(isoString).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
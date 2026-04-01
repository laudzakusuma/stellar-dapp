import { useState, useCallback, useEffect } from "react";
import {
  getPublicKey,
  isConnected,
  isAllowed,
  requestAccess,
  signTransaction,
  WatchWalletChanges,
} from "@stellar/freighter-api";

export function useFreighter() {
  const [publicKey, setPublicKey] = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState(null);
  const [freighterInstalled, setFreighterInstalled] = useState(true);

  // Check on mount if already connected
  useEffect(() => {
    async function checkConnection() {
      try {
        const connected = await isConnected();
        if (!connected.isConnected) {
          setFreighterInstalled(false);
          return;
        }
        const allowed = await isAllowed();
        if (allowed.isAllowed) {
          const pk = await getPublicKey();
          if (pk.publicKey) setPublicKey(pk.publicKey);
        }
      } catch {
        setFreighterInstalled(false);
      }
    }
    checkConnection();
  }, []);

  // Watch for wallet account changes
  useEffect(() => {
    if (!publicKey) return;
    let watcher;
    try {
      watcher = new WatchWalletChanges(3000);
      watcher.watch(async () => {
        try {
          const pk = await getPublicKey();
          if (pk.publicKey && pk.publicKey !== publicKey) {
            setPublicKey(pk.publicKey);
          }
        } catch {}
      });
    } catch {}
    return () => {
      if (watcher) watcher.stop();
    };
  }, [publicKey]);

  const connect = useCallback(async () => {
    setConnecting(true);
    setError(null);
    try {
      const connected = await isConnected();
      if (!connected.isConnected) {
        setFreighterInstalled(false);
        throw new Error("Freighter wallet not installed.");
      }
      const access = await requestAccess();
      if (access.error) throw new Error(access.error);
      setPublicKey(access.publicKey);
    } catch (err) {
      setError(err.message || "Failed to connect wallet.");
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setPublicKey(null);
    setError(null);
  }, []);

  const sign = useCallback(
    async (xdr, opts) => {
      const result = await signTransaction(xdr, opts);
      if (result.error) throw new Error(result.error);
      return result.signedTxXdr;
    },
    []
  );

  return {
    publicKey,
    connecting,
    error,
    freighterInstalled,
    connect,
    disconnect,
    signTransaction: sign,
  };
}
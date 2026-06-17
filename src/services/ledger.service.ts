export async function recordToLedger(data: unknown) {
  console.log("MOCK LEDGER:", data);

  return {
    txId: "mock-tx-id",
  };
}
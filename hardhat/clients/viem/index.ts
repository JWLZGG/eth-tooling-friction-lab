import { createPublicClient, createWalletClient, http, parseAbi } from "viem";
import { foundry } from "viem/chains";
import { privateKeyToAccount } from "viem/accounts";

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS as `0x${string}`;

if (!CONTRACT_ADDRESS) {
  throw new Error("Missing CONTRACT_ADDRESS env var");
}

const abi = parseAbi([
  "function number() view returns (uint256)",
  "function increment()",
  "function incrementIfUnder(uint256 max)",
  "error OverMax(uint256 current, uint256 max)",
  "event Incremented(uint256 newNumber, address caller)",
]);


const publicClient = createPublicClient({
  chain: foundry,
  transport: http("http://127.0.0.1:8545"),
});

const account = privateKeyToAccount(
  "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80" // anvil default
);

const walletClient = createWalletClient({
  account,
  chain: foundry,
  transport: http("http://127.0.0.1:8545"),
});

async function main() {
  const before = await publicClient.readContract({
    address: CONTRACT_ADDRESS,
    abi,
    functionName: "number",
  });

  console.log("Before:", before.toString());

  const hash = await walletClient.writeContract({
    address: CONTRACT_ADDRESS,
    abi,
    functionName: "increment",
  });

  await publicClient.waitForTransactionReceipt({ hash });

  const after = await publicClient.readContract({
    address: CONTRACT_ADDRESS,
    abi,
    functionName: "number",
  });

  console.log("After:", after.toString());

    // --- Intentional revert to test error decoding ---
  try {
    // Simulate first so we can see a decoded error without spending gas.
    await publicClient.simulateContract({
      address: CONTRACT_ADDRESS,
      abi,
      functionName: "incrementIfUnder",
      args: [0n],
      account: account.address,
    });

    // If simulation somehow doesn't revert, actually send it.
    const badHash = await walletClient.writeContract({
      address: CONTRACT_ADDRESS,
      abi,
      functionName: "incrementIfUnder",
      args: [0n],
    });
    await publicClient.waitForTransactionReceipt({ hash: badHash });
  } catch (err: any) {
    console.log("\n✅ Expected revert caught.");
    console.log("Short message:", err?.shortMessage ?? err?.message);

    // viem typically attaches decoded error info here when ABI includes the custom error:
    const name = err?.data?.errorName;
    const args = err?.data?.args;

    if (name) {
      console.log("Decoded custom error:", name);
      console.log("Decoded args:", args);
    } else {
      console.log("No decoded custom error fields found (still useful):", err);
    }
  }


   publicClient.watchEvent({
    address: CONTRACT_ADDRESS,
    abi,
    eventName: "Incremented",
    onLogs(logs) {
      for (const log of logs) console.log("Event:", log.args);
    },
  });

  // give the watcher a moment
  setTimeout(() => process.exit(0), 5000);



main().catch(console.error);

import { network } from "hardhat";

async function main() {
  const { viem, networkName } = await network.connect();

  console.log(`Deploying FrictionCounter to ${networkName}...`);

  // If your FrictionCounter constructor takes an initial value (e.g. uint256 initialNumber)
  const frictionCounter = await viem.deployContract("FrictionCounter", [0n]);

  console.log("FrictionCounter deployed to:", frictionCounter.address);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

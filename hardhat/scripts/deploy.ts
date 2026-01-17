import hre from "hardhat";

async function main() {
  // Hardhat toolbox viem exposes a viem client via hre.viem
  const publicClient = await hre.viem.getPublicClient();
  const walletClient = await hre.viem.getWalletClient();

  const artifact = await hre.artifacts.readArtifact("FrictionCounter");

  const hash = await walletClient.deployContract({
    abi: artifact.abi,
    bytecode: artifact.bytecode as `0x${string}`,
    args: [0n],
  });

  const receipt = await publicClient.waitForTransactionReceipt({ hash });

  console.log("FrictionCounter deployed to:", receipt.contractAddress);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

import hre from "hardhat";

async function main() {
  console.log("🧿 Deploying HashBoundVault to Ethereum Sepolia...");
  console.log("Where Trust Meets the Chain\n");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(balance), "ETH\n");

  // Deploy contract
  const HashBoundVault = await hre.ethers.getContractFactory("HashBoundVault");
  const vault = await HashBoundVault.deploy();

  await vault.waitForDeployment();

  const contractAddress = await vault.getAddress();

  console.log("✅ HashBoundVault deployed to:", contractAddress);
  console.log("\n🔗 View on Etherscan:");
  console.log(`https://sepolia.etherscan.io/address/${contractAddress}`);
  console.log("\n📝 Save this address to your frontend config!");
  console.log("\nContract deployment complete! 🎉");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

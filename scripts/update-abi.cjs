const fs = require('fs');
const path = require('path');

// Read the compiled artifact
const artifactPath = path.join(__dirname, '../artifacts/contracts/HashBoundVault.sol/HashBoundVault.json');
const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));

// Read current config
const configPath = path.join(__dirname, '../src/config/contract.js');
const configContent = fs.readFileSync(configPath, 'utf8');

// Extract current contract address
const addressMatch = configContent.match(/export const CONTRACT_ADDRESS = "(.+?)"/);
const currentAddress = addressMatch ? addressMatch[1] : "YOUR_CONTRACT_ADDRESS_HERE";

// Create new config content
const newConfig = `// Deployed contract address on Ethereum Sepolia
export const CONTRACT_ADDRESS = "${currentAddress}";

export const CONTRACT_ABI = ${JSON.stringify(artifact.abi, null, 2)};

export const SEPOLIA_CHAIN_ID = 11155111;
export const SEPOLIA_RPC_URLS = [
  "https://ethereum-sepolia.gateway.tatum.io",
  "https://ethereum-sepolia-public.nodies.app",
  "https://ethereum-sepolia-rpc.publicnode.com",
];
`;

// Write updated config
fs.writeFileSync(configPath, newConfig);
console.log('✅ ABI updated successfully!');
console.log(`📝 Contract address: ${currentAddress}`);

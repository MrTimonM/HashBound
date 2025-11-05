const { ethers } = require('hardhat');

const CONTRACT_ADDRESS = '0xf7E1c63a215F4D0877FDc188d86cB9EA99A04635';
const CONTRACT_ABI = require('../artifacts/contracts/HashBoundVault.sol/HashBoundVault.json').abi;

async function check() {
  const provider = new ethers.JsonRpcProvider('https://ethereum-sepolia-rpc.publicnode.com');
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
  
  const total = await contract.totalVaults();
  console.log('✅ Total vaults on NEW contract:', total.toString());
  console.log('');
  
  for(let i = 0; i < total; i++) {
    try {
      const vault = await contract.getVault(i);
      console.log(`📦 Token #${i}:`);
      console.log(`   Message: "${vault.message}"`);
      console.log(`   Hash: ${vault.documentHash}`);
      console.log(`   View: https://sepolia.etherscan.io/token/${CONTRACT_ADDRESS}?a=${i}`);
      console.log('');
    } catch(e) {
      console.log(`❌ Token #${i}: Error - ${e.message}`);
    }
  }
}

check();

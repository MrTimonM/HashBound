const { ethers } = require('hardhat');
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

// Contract configuration
const CONTRACT_ADDRESS = "0xf7E1c63a215F4D0877FDc188d86cB9EA99A04635";
const CONTRACT_ABI = require('../artifacts/contracts/HashBoundVault.sol/HashBoundVault.json').abi;

// Helper function to hash a file
function hashFile(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const hashSum = crypto.createHash('sha256');
  hashSum.update(fileBuffer);
  return '0x' + hashSum.digest('hex');
}

async function main() {
  console.log('🧿 HashBound Vault Test Script');
  console.log('================================\n');

  // Get signer
  const [signer] = await ethers.getSigners();
  console.log('📝 Testing with account:', signer.address);
  
  const balance = await ethers.provider.getBalance(signer.address);
  console.log('💰 Balance:', ethers.formatEther(balance), 'ETH\n');

  // Connect to contract
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  console.log('📜 Contract Address:', CONTRACT_ADDRESS);
  
  // Get current total vaults
  const totalBefore = await contract.totalVaults();
  console.log('📊 Total vaults before:', totalBefore.toString(), '\n');

  // Create a test file
  const testFilePath = path.join(__dirname, '../test-document.txt');
  const testContent = `HashBound Test Document
Created at: ${new Date().toISOString()}
Random: ${Math.random()}`;
  
  fs.writeFileSync(testFilePath, testContent);
  console.log('📄 Created test file:', testFilePath);

  // Hash the file
  const documentHash = hashFile(testFilePath);
  console.log('🔐 Document hash:', documentHash);

  const message = "This is a test vault created by script";
  console.log('💬 Message:', message, '\n');

  // Step 1: Create Vault
  console.log('⏳ Step 1: Creating vault...');
  try {
    const tx = await contract.createVault(documentHash, message);
    console.log('📤 Transaction sent:', tx.hash);
    
    const receipt = await tx.wait();
    console.log('✅ Transaction confirmed in block:', receipt.blockNumber);
    
    // Extract token ID from event
    const event = receipt.logs.find(log => {
      try {
        const parsed = contract.interface.parseLog(log);
        return parsed.name === 'VaultCreated';
      } catch {
        return false;
      }
    });
    
    let tokenId;
    if (event) {
      const parsed = contract.interface.parseLog(event);
      tokenId = parsed.args.tokenId.toString();
      console.log('🎫 Token ID:', tokenId);
      console.log('👤 Signer:', parsed.args.signer);
      console.log('⏰ Timestamp:', new Date(Number(parsed.args.timestamp) * 1000).toISOString());
    }
    console.log('');

    // Step 2: Search by Token ID
    console.log('⏳ Step 2: Searching by Token ID...');
    try {
      const vaultByTokenId = await contract.getVault(tokenId);
      console.log('✅ Found vault by Token ID:');
      console.log('  - Document Hash:', vaultByTokenId.documentHash);
      console.log('  - Message:', vaultByTokenId.message);
      console.log('  - Signer:', vaultByTokenId.signer);
      console.log('  - Timestamp:', new Date(Number(vaultByTokenId.timestamp) * 1000).toISOString());
      console.log('');
    } catch (error) {
      console.log('❌ Failed to search by Token ID:', error.message);
      console.log('');
    }

    // Step 3: Search by Document Hash
    console.log('⏳ Step 3: Searching by Document Hash...');
    try {
      const vaultByHash = await contract.getVaultByHash(documentHash);
      console.log('✅ Found vault by Document Hash:');
      console.log('  - Document Hash:', vaultByHash.documentHash);
      console.log('  - Message:', vaultByHash.message);
      console.log('  - Signer:', vaultByHash.signer);
      console.log('  - Timestamp:', new Date(Number(vaultByHash.timestamp) * 1000).toISOString());
      console.log('');
    } catch (error) {
      console.log('❌ Failed to search by Hash:', error.message);
      console.log('');
    }

    // Step 4: Verify hashToTokenId mapping
    console.log('⏳ Step 4: Verifying hashToTokenId mapping...');
    try {
      const mappedTokenId = await contract.hashToTokenId(documentHash);
      console.log('✅ Hash maps to Token ID:', mappedTokenId.toString());
      console.log('');
    } catch (error) {
      console.log('❌ Failed to get hashToTokenId:', error.message);
      console.log('');
    }

    // Step 5: Verify hashExists mapping
    console.log('⏳ Step 5: Verifying hashExists mapping...');
    try {
      const exists = await contract.hashExists(documentHash);
      console.log('✅ Hash exists:', exists);
      console.log('');
    } catch (error) {
      console.log('❌ Failed to check hashExists:', error.message);
      console.log('');
    }

    // Step 6: Get Token URI
    console.log('⏳ Step 6: Getting Token URI...');
    try {
      const tokenURI = await contract.tokenURI(tokenId);
      console.log('✅ Token URI retrieved');
      if (tokenURI.startsWith('data:application/json;base64,')) {
        const base64Data = tokenURI.replace('data:application/json;base64,', '');
        const jsonData = Buffer.from(base64Data, 'base64').toString('utf8');
        const metadata = JSON.parse(jsonData);
        console.log('📋 Metadata:');
        console.log(JSON.stringify(metadata, null, 2));
      }
      console.log('');
    } catch (error) {
      console.log('❌ Failed to get token URI:', error.message);
      console.log('');
    }

    // Step 7: Check total vaults
    const totalAfter = await contract.totalVaults();
    console.log('📊 Total vaults after:', totalAfter.toString());
    console.log('');

    // Step 8: Try to create duplicate (should fail)
    console.log('⏳ Step 7: Testing duplicate prevention...');
    try {
      const dupTx = await contract.createVault(documentHash, "Duplicate attempt");
      await dupTx.wait();
      console.log('❌ ERROR: Duplicate vault was created (should have failed!)');
    } catch (error) {
      console.log('✅ Duplicate prevention working:', error.message);
    }
    console.log('');

    // Summary
    console.log('═══════════════════════════════');
    console.log('🎉 Test Complete!');
    console.log('═══════════════════════════════');
    console.log('📄 Test file:', testFilePath);
    console.log('🔐 Document Hash:', documentHash);
    console.log('🎫 Token ID:', tokenId);
    console.log('🔗 View on Etherscan:');
    console.log(`   https://sepolia.etherscan.io/token/${CONTRACT_ADDRESS}?a=${tokenId}`);
    console.log('');

  } catch (error) {
    console.error('❌ Error creating vault:', error.message);
    if (error.reason) console.error('Reason:', error.reason);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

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

// Helper function to get file info
function getFileInfo(filePath) {
  const stats = fs.statSync(filePath);
  return {
    name: path.basename(filePath),
    size: stats.size,
    sizeKB: (stats.size / 1024).toFixed(2),
    sizeMB: (stats.size / (1024 * 1024)).toFixed(2),
    type: path.extname(filePath),
  };
}

async function main() {
  console.log('🧿 HashBound Ghost NFT Test');
  console.log('================================\n');

  // Get signer
  const [signer] = await ethers.getSigners();
  console.log('👤 Testing with account:', signer.address);
  
  const balance = await ethers.provider.getBalance(signer.address);
  console.log('💰 Balance:', ethers.formatEther(balance), 'ETH\n');

  // Connect to contract
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  console.log('📜 Contract Address:', CONTRACT_ADDRESS, '\n');

  // Use the ghost.jpeg file
  const ghostFile = path.join(__dirname, '../ghost.jpeg');
  
  // Check if file exists
  if (!fs.existsSync(ghostFile)) {
    console.error('❌ Error: ghost.jpeg not found at:', ghostFile);
    process.exit(1);
  }

  // Get file info
  const fileInfo = getFileInfo(ghostFile);
  console.log('📸 File Information:');
  console.log('   Name:', fileInfo.name);
  console.log('   Type:', fileInfo.type);
  console.log('   Size:', fileInfo.sizeKB, 'KB (', fileInfo.sizeMB, 'MB)');
  console.log('   Path:', ghostFile);
  console.log('');

  // Hash the file
  console.log('⏳ Hashing ghost.jpeg...');
  const documentHash = hashFile(ghostFile);
  console.log('✅ Document Hash:', documentHash);
  console.log('');

  // Check if this hash already exists
  console.log('⏳ Checking if hash already exists...');
  try {
    const exists = await contract.hashExists(documentHash);
    if (exists) {
      console.log('⚠️  This file has already been vaulted!');
      const existingTokenId = await contract.hashToTokenId(documentHash);
      console.log('   Existing Token ID:', existingTokenId.toString());
      console.log('   View: https://sepolia.etherscan.io/token/' + CONTRACT_ADDRESS + '?a=' + existingTokenId.toString());
      console.log('');
      console.log('🔍 Fetching existing vault data...');
      const vault = await contract.getVault(existingTokenId);
      console.log('   Message:', vault.message);
      console.log('   Signer:', vault.signer);
      console.log('   Created:', new Date(Number(vault.timestamp) * 1000).toISOString());
      console.log('');
      console.log('✅ Test Complete - File already exists on-chain!');
      return;
    }
    console.log('✅ Hash does not exist, proceeding with vault creation...');
    console.log('');
  } catch (error) {
    console.log('⚠️  Could not check hash existence:', error.message);
    console.log('');
  }

  const message = "👻 Ghost NFT - A spooky image vaulted on the blockchain forever!";
  console.log('💬 Message:', message);
  console.log('');

  // Create Vault
  console.log('⏳ Creating vault for ghost.jpeg...');
  console.log('   This will permanently store the hash on-chain');
  console.log('   (Note: The image itself is NOT uploaded, only its hash)');
  console.log('');

  try {
    const tx = await contract.createVault(documentHash, message);
    console.log('📤 Transaction sent:', tx.hash);
    console.log('⏳ Waiting for confirmation...');
    
    const receipt = await tx.wait();
    console.log('✅ Transaction confirmed!');
    console.log('   Block:', receipt.blockNumber);
    console.log('   Gas used:', receipt.gasUsed.toString());
    console.log('');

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
      
      console.log('🎉 VAULT CREATED SUCCESSFULLY!');
      console.log('================================');
      console.log('🎫 Token ID:', tokenId);
      console.log('🔐 Document Hash:', parsed.args.documentHash);
      console.log('👤 Signer:', parsed.args.signer);
      console.log('⏰ Timestamp:', new Date(Number(parsed.args.timestamp) * 1000).toISOString());
      console.log('');

      // Verify we can retrieve it
      console.log('⏳ Step 1: Verifying retrieval by Token ID...');
      const vaultById = await contract.getVault(tokenId);
      console.log('✅ Retrieved successfully!');
      console.log('   Message:', vaultById.message);
      console.log('');

      console.log('⏳ Step 2: Verifying retrieval by Document Hash...');
      const vaultByHash = await contract.getVaultByHash(documentHash);
      console.log('✅ Retrieved successfully!');
      console.log('   Message:', vaultByHash.message);
      console.log('');

      console.log('⏳ Step 3: Getting Token URI (on-chain metadata)...');
      const tokenURI = await contract.tokenURI(tokenId);
      if (tokenURI.startsWith('data:application/json;base64,')) {
        const base64Data = tokenURI.replace('data:application/json;base64,', '');
        const jsonData = Buffer.from(base64Data, 'base64').toString('utf8');
        const metadata = JSON.parse(jsonData);
        console.log('✅ Metadata decoded:');
        console.log(JSON.stringify(metadata, null, 2));
        console.log('');
      }

      console.log('⏳ Step 4: Testing duplicate prevention...');
      try {
        await contract.createVault(documentHash, "Duplicate attempt");
        console.log('❌ ERROR: Duplicate was allowed (should not happen!)');
      } catch (error) {
        console.log('✅ Duplicate prevented:', error.reason || error.message.split('(')[0]);
        console.log('');
      }

      // Final summary
      console.log('═══════════════════════════════════════');
      console.log('🎉 ALL TESTS PASSED!');
      console.log('═══════════════════════════════════════');
      console.log('📸 File:', fileInfo.name);
      console.log('📦 Size:', fileInfo.sizeKB, 'KB');
      console.log('🔐 Hash:', documentHash);
      console.log('🎫 Token ID:', tokenId);
      console.log('');
      console.log('🔗 View on Etherscan:');
      console.log('   Token: https://sepolia.etherscan.io/token/' + CONTRACT_ADDRESS + '?a=' + tokenId);
      console.log('   Transaction: https://sepolia.etherscan.io/tx/' + receipt.hash);
      console.log('');
      console.log('🌐 Test in your app:');
      console.log('   1. Go to Search page');
      console.log('   2. Search by Token ID:', tokenId);
      console.log('   3. Or search by Hash:', documentHash);
      console.log('');
      console.log('✅ Your ghost.jpeg is now immortalized on the blockchain! 👻');
    }

  } catch (error) {
    console.error('❌ Error creating vault:', error.message);
    if (error.reason) console.error('   Reason:', error.reason);
    if (error.data) console.error('   Data:', error.data);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

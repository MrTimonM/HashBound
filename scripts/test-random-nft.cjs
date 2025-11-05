const { ethers } = require('hardhat');
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');
const FormData = require('form-data');
const https = require('https');

// Contract configuration
const CONTRACT_ADDRESS = "0x4B4B84b118C509Df6cE0D5CddA65902477144A19";
const CONTRACT_ABI = require('../artifacts/contracts/HashBoundVault.sol/HashBoundVault.json').abi;

// Pinata configuration
const PINATA_JWT = process.env.VITE_PINATA_JWT || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiIzYzgzYzk3Ni1mOWQ0LTRhMjQtOTdmOS1kOTc4ZTZlYjlkZTQiLCJlbWFpbCI6ImFtYXppbmdtaDg5MUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiMjJiN2ExODZjZjkxOGM5NGVmYjciLCJzY29wZWRLZXlTZWNyZXQiOiJjNzdjYjNhOTlmOTQ1ODdlNzBhMmQzNzExOTUxMzczMjA0ZjQ3MDQyZThiYjM0NWVmOTM0MTIwMDEyMTkyNmQ3IiwiZXhwIjoxNzkzNzc2MDYyfQ.teITE6YqRITS4JgsIHfE7jmrgTanhIG7tQt6-uean0w';

// Helper function to hash a file
function hashFile(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const hashSum = crypto.createHash('sha256');
  hashSum.update(fileBuffer);
  return '0x' + hashSum.digest('hex');
}

// Upload file to IPFS
async function uploadFileToIPFS(filePath) {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append('file', fs.createReadStream(filePath));
    
    const options = {
      method: 'POST',
      host: 'api.pinata.cloud',
      path: '/pinning/pinFileToIPFS',
      headers: {
        ...formData.getHeaders(),
        'Authorization': `Bearer ${PINATA_JWT}`,
      },
    };
    
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const result = JSON.parse(data);
        resolve(result.IpfsHash);
      });
    });
    
    req.on('error', reject);
    formData.pipe(req);
  });
}

// Upload JSON to IPFS
async function uploadJSONToIPFS(json) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      pinataContent: json,
      pinataOptions: { cidVersion: 1 },
    });
    
    const options = {
      method: 'POST',
      host: 'api.pinata.cloud',
      path: '/pinning/pinJSONToIPFS',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PINATA_JWT}`,
        'Content-Length': Buffer.byteLength(body),
      },
    };
    
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const result = JSON.parse(data);
        resolve(result.IpfsHash);
      });
    });
    
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// Generate random colorful SVG
function generateRandomImage(tokenId, fileName) {
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
  const randomColor1 = colors[Math.floor(Math.random() * colors.length)];
  const randomColor2 = colors[Math.floor(Math.random() * colors.length)];
  const randomEmoji = ['🎨', '🌟', '🚀', '🎭', '🎪', '🎨', '🌈', '⚡'][Math.floor(Math.random() * 8)];
  
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${randomColor1};stop-opacity:1"/>
        <stop offset="100%" style="stop-color:${randomColor2};stop-opacity:1"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <rect width="800" height="800" fill="url(#grad)"/>
    <circle cx="400" cy="300" r="150" fill="rgba(255,255,255,0.2)" filter="url(#glow)"/>
    <text x="400" y="250" font-size="120" text-anchor="middle" fill="white" filter="url(#glow)">${randomEmoji}</text>
    <text x="400" y="380" font-size="42" font-weight="bold" text-anchor="middle" fill="white">HashBound NFT</text>
    <text x="400" y="440" font-size="28" text-anchor="middle" fill="rgba(255,255,255,0.9)">#${tokenId}</text>
    <rect x="100" y="480" width="600" height="220" rx="20" fill="rgba(0,0,0,0.3)"/>
    <text x="400" y="530" font-size="20" text-anchor="middle" fill="white">🔐 Soulbound Token</text>
    <text x="400" y="570" font-size="16" text-anchor="middle" fill="rgba(255,255,255,0.8)">Document: ${fileName}</text>
    <text x="400" y="610" font-size="14" text-anchor="middle" fill="rgba(255,255,255,0.7)">Permanently locked to owner</text>
    <text x="400" y="650" font-size="14" text-anchor="middle" fill="rgba(255,255,255,0.6)">Cannot be transferred</text>
    <text x="400" y="750" font-size="18" text-anchor="middle" fill="rgba(255,255,255,0.8)">Where Trust Meets the Chain 🧿</text>
  </svg>`;
}

// Generate vault SVG
function generateVaultSVG(tokenId) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" style="stop-color:#667eea"/><stop offset="100%" style="stop-color:#764ba2"/></linearGradient></defs>
    <rect width="500" height="500" fill="url(#g)"/>
    <text x="250" y="150" font-size="80" text-anchor="middle" fill="white">🧿</text>
    <text x="250" y="230" font-size="32" font-weight="bold" text-anchor="middle" fill="white">HashBound Vault</text>
    <text x="250" y="280" font-size="24" text-anchor="middle" fill="#e0e0e0">#${tokenId}</text>
    <text x="250" y="350" font-size="16" text-anchor="middle" fill="white">🔒 Soulbound NFT</text>
    <text x="250" y="420" font-size="14" text-anchor="middle" fill="rgba(255,255,255,0.7)">Where Trust Meets the Chain</text>
  </svg>`;
}

async function main() {
  console.log('🎨 HashBound Random NFT Test');
  console.log('=====================================\n');

  const [signer] = await ethers.getSigners();
  console.log('👤 Account:', signer.address);
  
  const balance = await ethers.provider.getBalance(signer.address);
  console.log('💰 Balance:', ethers.formatEther(balance), 'ETH\n');

  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  console.log('📜 Contract:', CONTRACT_ADDRESS, '\n');

  const nextTokenId = await contract.totalVaults();
  console.log('🎫 Next Token ID:', nextTokenId.toString(), '\n');

  // Generate random test document
  const testFileName = `test-document-${Date.now()}.txt`;
  const testContent = `HashBound Test Document
Generated at: ${new Date().toISOString()}
Random ID: ${Math.random().toString(36).substring(7)}
Token ID: ${nextTokenId.toString()}

This is a randomly generated test document to verify the HashBound vault system with IPFS storage.`;

  const testFilePath = path.join(__dirname, `../${testFileName}`);
  fs.writeFileSync(testFilePath, testContent);
  
  console.log('📄 Created test document:', testFileName);
  console.log('📦 Size:', (testContent.length / 1024).toFixed(2), 'KB\n');

  const documentHash = hashFile(testFilePath);
  console.log('🔐 Document Hash:', documentHash, '\n');

  // Step 1: Upload test document
  console.log('📤 Step 1: Uploading test document to IPFS...');
  const fileCID = await uploadFileToIPFS(testFilePath);
  console.log('✅ Uploaded:', fileCID);
  console.log('🔗 URL: https://gateway.pinata.cloud/ipfs/' + fileCID, '\n');

  // Step 2: Generate and upload random colorful image
  console.log('🎨 Step 2: Generating random colorful NFT image...');
  const randomImage = generateRandomImage(nextTokenId.toString(), testFileName);
  const imagePath = path.join(__dirname, `../random-nft-${nextTokenId}.svg`);
  fs.writeFileSync(imagePath, randomImage);
  console.log('✅ Generated:', imagePath);
  
  console.log('📤 Uploading NFT image to IPFS...');
  const imageCID = await uploadFileToIPFS(imagePath);
  console.log('✅ Uploaded:', imageCID);
  console.log('🔗 URL: https://gateway.pinata.cloud/ipfs/' + imageCID, '\n');

  // Step 3: Create metadata
  console.log('📤 Step 3: Creating and uploading metadata...');
  const metadata = {
    name: `HashBound Vault #${nextTokenId}`,
    description: `🎨 Randomly generated NFT vault with document proof. This soulbound token contains cryptographic verification of "${testFileName}". The token is permanently bound to the owner's wallet and cannot be transferred or sold.`,
    image: `ipfs://${imageCID}`,
    external_url: `https://hashbound.app/vault/${nextTokenId}`,
    attributes: [
      { trait_type: 'Document Hash', value: documentHash },
      { trait_type: 'Original File', value: testFileName },
      { trait_type: 'File Size', value: `${(testContent.length / 1024).toFixed(2)} KB` },
      { trait_type: 'Signer', value: signer.address },
      { trait_type: 'Message', value: '🎨 Randomly generated test NFT!' },
      { trait_type: 'Soulbound', value: 'Yes' },
      { trait_type: 'File IPFS', value: fileCID },
      { trait_type: 'Generated', value: new Date().toISOString() },
    ],
    properties: {
      documentHash,
      fileCID,
      imageCID,
      fileName: testFileName,
      fileSize: testContent.length,
      generatedAt: new Date().toISOString(),
    },
  };
  
  const metadataCID = await uploadJSONToIPFS(metadata);
  console.log('✅ Metadata uploaded:', metadataCID);
  console.log('🔗 URL: https://gateway.pinata.cloud/ipfs/' + metadataCID, '\n');

  // Step 4: Mint NFT
  console.log('📤 Step 4: Minting vault on blockchain...');
  const message = '🎨 Randomly generated test NFT!';
  const metadataURI = `ipfs://${metadataCID}`;
  
  const tx = await contract.createVault(documentHash, message, metadataURI);
  console.log('⏳ TX:', tx.hash);
  
  const receipt = await tx.wait();
  console.log('✅ Confirmed in block:', receipt.blockNumber, '\n');

  const event = receipt.logs.find(log => {
    try {
      return contract.interface.parseLog(log).name === 'VaultCreated';
    } catch {
      return false;
    }
  });

  const tokenId = event ? contract.interface.parseLog(event).args.tokenId.toString() : nextTokenId.toString();

  // Cleanup
  fs.unlinkSync(testFilePath);
  fs.unlinkSync(imagePath);

  console.log('═══════════════════════════════════════');
  console.log('🎉 SUCCESS! RANDOM NFT MINTED!');
  console.log('═══════════════════════════════════════');
  console.log('🎫 Token ID:', tokenId);
  console.log('📄 Test Document:', testFileName);
  console.log('🔐 Document Hash:', documentHash);
  console.log('🎨 NFT Image IPFS:', `ipfs://${imageCID}`);
  console.log('📄 File IPFS:', `ipfs://${fileCID}`);
  console.log('📋 Metadata IPFS:', `ipfs://${metadataCID}`);
  console.log('');
  console.log('🔗 View on Etherscan:');
  console.log('   https://sepolia.etherscan.io/token/' + CONTRACT_ADDRESS + '?a=' + tokenId);
  console.log('');
  console.log('🎨 View NFT Image:');
  console.log('   https://gateway.pinata.cloud/ipfs/' + imageCID);
  console.log('');
  console.log('📋 View Metadata:');
  console.log('   https://gateway.pinata.cloud/ipfs/' + metadataCID);
  console.log('');
  console.log('✨ Random NFT successfully minted with full IPFS storage! 🎨');
  console.log('');
  console.log('💡 Tip: The image should appear on Etherscan within 10-15 minutes.');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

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
const PINATA_JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiIzYzgzYzk3Ni1mOWQ0LTRhMjQtOTdmOS1kOTc4ZTZlYjlkZTQiLCJlbWFpbCI6ImFtYXppbmdtaDg5MUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiMjJiN2ExODZjZjkxOGM5NGVmYjciLCJzY29wZWRLZXlTZWNyZXQiOiJjNzdjYjNhOTlmOTQ1ODdlNzBhMmQzNzExOTUxMzczMjA0ZjQ3MDQyZThiYjM0NWVmOTM0MTIwMDEyMTkyNmQ3IiwiZXhwIjoxNzkzNzc2MDYyfQ.teITE6YqRITS4JgsIHfE7jmrgTanhIG7tQt6-uean0w';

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

async function main() {
  console.log('🌅 HashBound Sky.jpg NFT Test');
  console.log('=====================================\n');

  const [signer] = await ethers.getSigners();
  console.log('👤 Account:', signer.address);
  
  const balance = await ethers.provider.getBalance(signer.address);
  console.log('💰 Balance:', ethers.formatEther(balance), 'ETH\n');

  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  console.log('📜 Contract:', CONTRACT_ADDRESS, '\n');

  const skyFile = path.join(__dirname, '../sky.jpg');
  
  if (!fs.existsSync(skyFile)) {
    console.error('❌ sky.jpg not found');
    process.exit(1);
  }

  const stats = fs.statSync(skyFile);
  console.log('🌅 File: sky.jpg');
  console.log('📦 Size:', (stats.size / 1024).toFixed(2), 'KB\n');

  const documentHash = hashFile(skyFile);
  console.log('🔐 Document Hash:', documentHash, '\n');

  const nextTokenId = await contract.totalVaults();
  console.log('🎫 Next Token ID:', nextTokenId.toString(), '\n');

  // Step 1: Upload sky.jpg as the NFT image directly
  console.log('📤 Step 1: Uploading sky.jpg as NFT image to IPFS...');
  const imageCID = await uploadFileToIPFS(skyFile);
  console.log('✅ Image uploaded:', imageCID);
  console.log('🔗 Image URL: https://gateway.pinata.cloud/ipfs/' + imageCID, '\n');

  // Step 2: Upload original file hash document (text file with hash info)
  console.log('📤 Step 2: Creating hash document...');
  const hashDoc = `HashBound Vault Document
  
File: sky.jpg
Hash: ${documentHash}
Size: ${(stats.size / 1024).toFixed(2)} KB
Token: #${nextTokenId}
Created: ${new Date().toISOString()}
Signer: ${signer.address}

This document proves the existence and authenticity of sky.jpg at this specific moment in time.`;

  const hashDocPath = '/tmp/sky-hash-doc.txt';
  fs.writeFileSync(hashDocPath, hashDoc);
  const docCID = await uploadFileToIPFS(hashDocPath);
  console.log('✅ Document uploaded:', docCID);
  console.log('🔗 Doc URL: https://gateway.pinata.cloud/ipfs/' + docCID, '\n');

  // Step 3: Create OpenSea-compatible metadata with HTTPS gateway URLs
  console.log('📤 Step 3: Creating OpenSea-compatible metadata...');
  const metadata = {
    name: `HashBound Sky #${nextTokenId}`,
    description: `🌅 Beautiful sky image preserved on-chain forever. This soulbound NFT contains cryptographic proof of the original sky.jpg file (Hash: ${documentHash.substring(0, 20)}...). The token is permanently bound to ${signer.address.substring(0, 10)}... and cannot be transferred or sold. Total file size: ${(stats.size / 1024).toFixed(2)} KB.`,
    image: `https://gateway.pinata.cloud/ipfs/${imageCID}`,
    external_url: `https://hashbound.app/vault/${nextTokenId}`,
    animation_url: null,
    attributes: [
      {
        trait_type: 'Document Hash',
        value: documentHash
      },
      {
        trait_type: 'Original File',
        value: 'sky.jpg'
      },
      {
        trait_type: 'File Size',
        value: `${(stats.size / 1024).toFixed(2)} KB`
      },
      {
        trait_type: 'Signer',
        value: signer.address
      },
      {
        trait_type: 'Message',
        value: '🌅 Beautiful sky preserved forever'
      },
      {
        trait_type: 'Soulbound',
        value: 'Yes'
      },
      {
        trait_type: 'Minted',
        value: new Date().toISOString()
      }
    ],
    properties: {
      files: [
        {
          uri: `https://gateway.pinata.cloud/ipfs/${imageCID}`,
          type: 'image/jpeg'
        },
        {
          uri: `https://gateway.pinata.cloud/ipfs/${docCID}`,
          type: 'text/plain',
          name: 'Hash Document'
        }
      ],
      category: 'image',
      creators: [
        {
          address: signer.address,
          share: 100
        }
      ]
    }
  };
  
  const metadataCID = await uploadJSONToIPFS(metadata);
  console.log('✅ Metadata uploaded:', metadataCID);
  console.log('🔗 Metadata URL: https://gateway.pinata.cloud/ipfs/' + metadataCID, '\n');

  // Step 4: Mint NFT with IPFS URI
  console.log('📤 Step 4: Minting vault on blockchain...');
  const message = '🌅 Beautiful sky preserved forever';
  const metadataURI = `ipfs://${metadataCID}`;
  
  console.log('   Metadata URI:', metadataURI);
  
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

  console.log('═══════════════════════════════════════');
  console.log('🎉 SUCCESS! SKY.JPG NFT MINTED!');
  console.log('═══════════════════════════════════════');
  console.log('🎫 Token ID:', tokenId);
  console.log('🌅 File: sky.jpg');
  console.log('🔐 Document Hash:', documentHash);
  console.log('🖼️  NFT Image IPFS:', `ipfs://${imageCID}`);
  console.log('📄 Hash Doc IPFS:', `ipfs://${docCID}`);
  console.log('📋 Metadata IPFS:', `ipfs://${metadataCID}`);
  console.log('');
  console.log('🔗 View on Etherscan:');
  console.log('   https://sepolia.etherscan.io/token/' + CONTRACT_ADDRESS + '?a=' + tokenId);
  console.log('');
  console.log('🔗 View on Ethplorer:');
  console.log('   https://sepolia.ethplorer.io/address/' + CONTRACT_ADDRESS + '#tokens=' + tokenId);
  console.log('');
  console.log('🌅 View Sky Image:');
  console.log('   https://gateway.pinata.cloud/ipfs/' + imageCID);
  console.log('');
  console.log('📋 View Metadata:');
  console.log('   https://gateway.pinata.cloud/ipfs/' + metadataCID);
  console.log('');
  console.log('✨ Sky.jpg successfully minted with HTTPS gateway URLs! 🌅');
  console.log('');
  console.log('💡 Important: Using HTTPS gateway URLs for better compatibility with explorers!');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

import { PINATA_CONFIG } from '../config/ipfs';

/**
 * Compress image if it's too large (> 512KB)
 * @param {File} file - The image file
 * @returns {Promise<File>} - Compressed file
 */
async function compressImage(file) {
  const maxSize = 512 * 1024; // 512KB
  
  if (file.size <= maxSize) {
    return file;
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        // Calculate new dimensions maintaining aspect ratio
        const maxDimension = 1024;
        if (width > height && width > maxDimension) {
          height = (height / width) * maxDimension;
          width = maxDimension;
        } else if (height > maxDimension) {
          width = (width / height) * maxDimension;
          height = maxDimension;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        // Start with quality 0.8 and reduce if needed
        let quality = 0.8;
        canvas.toBlob(
          (blob) => {
            const compressedFile = new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            console.log(`📦 Compressed: ${(file.size / 1024).toFixed(2)}KB → ${(compressedFile.size / 1024).toFixed(2)}KB`);
            resolve(compressedFile);
          },
          'image/jpeg',
          quality
        );
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Upload file to IPFS via Pinata
 * @param {File} file - The file to upload
 * @param {boolean} compress - Whether to compress images
 * @returns {Promise<string>} - IPFS hash (CID)
 */
export async function uploadFileToIPFS(file, compress = true) {
  if (!PINATA_CONFIG.JWT) {
    throw new Error('Pinata JWT not configured. Please add VITE_PINATA_JWT to your .env file');
  }

  let fileToUpload = file;
  
  // Compress if it's an image and too large
  if (compress && file.type.startsWith('image/')) {
    fileToUpload = await compressImage(file);
  }

  const formData = new FormData();
  formData.append('file', fileToUpload);

  const pinataMetadata = JSON.stringify({
    name: file.name,
  });
  formData.append('pinataMetadata', pinataMetadata);

  const pinataOptions = JSON.stringify({
    cidVersion: 1,
  });
  formData.append('pinataOptions', pinataOptions);

  try {
    const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PINATA_CONFIG.JWT}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to upload to IPFS');
    }

    const data = await response.json();
    return data.IpfsHash; // Returns the CID
  } catch (error) {
    console.error('Error uploading to IPFS:', error);
    throw error;
  }
}

/**
 * Upload JSON metadata to IPFS via Pinata
 * @param {Object} metadata - The metadata object
 * @returns {Promise<string>} - IPFS hash (CID)
 */
export async function uploadMetadataToIPFS(metadata) {
  if (!PINATA_CONFIG.JWT) {
    throw new Error('Pinata JWT not configured. Please add VITE_PINATA_JWT to your .env file');
  }

  try {
    const response = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PINATA_CONFIG.JWT}`,
      },
      body: JSON.stringify({
        pinataContent: metadata,
        pinataMetadata: {
          name: `HashBound Vault Metadata`,
        },
        pinataOptions: {
          cidVersion: 1,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to upload metadata to IPFS');
    }

    const data = await response.json();
    return data.IpfsHash; // Returns the CID
  } catch (error) {
    console.error('Error uploading metadata to IPFS:', error);
    throw error;
  }
}

/**
 * Get IPFS URL from hash
 * @param {string} ipfsHash - The IPFS hash (CID)
 * @returns {string} - Full IPFS URL
 */
export function getIPFSUrl(ipfsHash) {
  return `${PINATA_CONFIG.GATEWAY_URL}${ipfsHash}`;
}

/**
 * Generate SVG image for vault
 * @param {number} tokenId - Token ID
 * @returns {string} - SVG string
 */
export function generateVaultSVG(tokenId) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#667eea"/>
        <stop offset="100%" style="stop-color:#764ba2"/>
      </linearGradient>
    </defs>
    <rect width="500" height="500" fill="url(#g)"/>
    <text x="250" y="150" font-size="80" text-anchor="middle" fill="white">🧿</text>
    <text x="250" y="230" font-size="32" font-weight="bold" text-anchor="middle" fill="white">HashBound Vault</text>
    <text x="250" y="280" font-size="24" text-anchor="middle" fill="#e0e0e0">#${tokenId}</text>
    <text x="250" y="350" font-size="16" text-anchor="middle" fill="white">🔒 Soulbound NFT</text>
    <text x="250" y="420" font-size="14" text-anchor="middle" fill="rgba(255,255,255,0.7)">Where Trust Meets the Chain</text>
  </svg>`;
}

/**
 * Upload vault image and metadata to IPFS
 * @param {File} file - The document file
 * @param {string} documentHash - The document hash
 * @param {string} message - User message
 * @param {string} signer - Signer address
 * @param {number} tokenId - Token ID
 * @param {File} [nftImage] - Optional custom NFT image
 * @returns {Promise<string>} - Metadata IPFS hash (CID)
 */
export async function uploadVaultToIPFS(file, documentHash, message, signer, tokenId, nftImage = null) {
  try {
    // Step 1: Upload the actual file to IPFS
    console.log('📤 Uploading file to IPFS...');
    const fileCID = await uploadFileToIPFS(file, false); // Don't compress the document
    console.log('✅ File uploaded:', fileCID);

    // Step 2: Upload NFT image (custom or generated SVG)
    let imageCID;
    if (nftImage) {
      console.log('📤 Uploading custom NFT image...');
      imageCID = await uploadFileToIPFS(nftImage, true); // Compress the image if needed
      console.log('✅ Custom image uploaded:', imageCID);
    } else {
      console.log('📤 Generating and uploading vault SVG...');
      const svg = generateVaultSVG(tokenId);
      const svgBlob = new Blob([svg], { type: 'image/svg+xml' });
      const svgFile = new File([svgBlob], `vault-${tokenId}.svg`, { type: 'image/svg+xml' });
      imageCID = await uploadFileToIPFS(svgFile, false);
      console.log('✅ SVG image uploaded:', imageCID);
    }

    // Step 3: Create metadata
    const metadata = {
      name: `HashBound Vault #${tokenId}`,
      description: `Soulbound NFT vault containing cryptographic proof of document authenticity. Original file: ${file.name}. This token cannot be transferred.`,
      image: `https://gateway.pinata.cloud/ipfs/${imageCID}`,
      external_url: `https://hashbound.app/vault/${tokenId}`,
      attributes: [
        {
          trait_type: 'Document Hash',
          value: documentHash,
        },
        {
          trait_type: 'Original File',
          value: file.name,
        },
        {
          trait_type: 'File Size',
          value: `${(file.size / 1024).toFixed(2)} KB`,
        },
        {
          trait_type: 'File Type',
          value: file.type || 'unknown',
        },
        {
          trait_type: 'Signer',
          value: signer,
        },
        {
          trait_type: 'Message',
          value: message,
        },
        {
          trait_type: 'Soulbound',
          value: 'Yes',
        },
        {
          trait_type: 'File IPFS',
          value: fileCID,
        },
      ],
      properties: {
        documentHash,
        fileCID,
        imageCID,
        originalFileName: file.name,
        fileSize: file.size,
        fileType: file.type,
      },
    };

    // Step 4: Upload metadata to IPFS
    console.log('📤 Uploading metadata to IPFS...');
    const metadataCID = await uploadMetadataToIPFS(metadata);
    console.log('✅ Metadata uploaded:', metadataCID);

    return metadataCID;
  } catch (error) {
    console.error('Error uploading to IPFS:', error);
    throw error;
  }
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';
import { useWallet } from '../context/WalletContext';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../config/contract';
import { hashFile, formatAddress, copyToClipboard, getEtherscanUrl } from '../utils/helpers';
import { uploadVaultToIPFS } from '../utils/ipfs';

const Vault = () => {
  const { account, signer } = useWallet();
  const [file, setFile] = useState(null);
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');
  const [documentHash, setDocumentHash] = useState('');
  const [isHashing, setIsHashing] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [mintedNFT, setMintedNFT] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setDocumentHash('');
    setMintedNFT(null);

    // Hash the file immediately
    setIsHashing(true);
    try {
      const hash = await hashFile(selectedFile);
      setDocumentHash(hash);
      toast.success('Document hashed successfully!');
    } catch (error) {
      console.error('Error hashing file:', error);
      toast.error('Failed to hash document');
    } finally {
      setIsHashing(false);
    }
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];
    if (!selectedImage) return;

    // Validate it's an image
    if (!selectedImage.type.startsWith('image/')) {
      toast.error('Please select a valid image file');
      return;
    }

    setImage(selectedImage);
    toast.success('Image selected!');
  };

  const handleMint = async () => {
    if (!account) {
      toast.error('Please connect your wallet first');
      return;
    }

    if (!file || !documentHash) {
      toast.error('Please select a document first');
      return;
    }

    if (!message.trim()) {
      toast.error('Please enter a message');
      return;
    }

    if (CONTRACT_ADDRESS === "YOUR_CONTRACT_ADDRESS_HERE") {
      toast.error('Contract not deployed yet. Please deploy the contract first.');
      return;
    }

    setIsMinting(true);
    const toastId = toast.loading('Preparing vault...');

    try {
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      // Step 1: Upload to IPFS
      toast.loading('📤 Uploading to IPFS...', { id: toastId });
      let metadataURI = '';
      
      try {
        // Get next token ID
        const nextTokenId = await contract.totalVaults();
        
        // Upload file, image, and metadata to IPFS (pass the optional image)
        const metadataCID = await uploadVaultToIPFS(
          file,
          documentHash,
          message,
          account,
          nextTokenId.toString(),
          image // Pass the optional NFT image
        );
        
        metadataURI = `ipfs://${metadataCID}`;
        toast.success('✅ Uploaded to IPFS!', { id: toastId, duration: 2000 });
        console.log('Metadata URI:', metadataURI);
      } catch (ipfsError) {
        console.error('IPFS upload failed:', ipfsError);
        toast.loading('⚠️ IPFS failed, using on-chain metadata...', { id: toastId });
        // Continue with empty metadataURI to use on-chain SVG
      }

      // Step 2: Create vault on blockchain
      toast.loading('🔐 Minting vault on blockchain...', { id: toastId });
      const tx = await contract.createVault(documentHash, message, metadataURI);
      toast.loading('⏳ Waiting for confirmation...', { id: toastId });

      const receipt = await tx.wait();

      // Extract tokenId from event
      const event = receipt.logs.find(log => {
        try {
          const parsedLog = contract.interface.parseLog(log);
          return parsedLog.name === 'VaultCreated';
        } catch {
          return false;
        }
      });

      let tokenId = null;
      if (event) {
        const parsedLog = contract.interface.parseLog(event);
        tokenId = parsedLog.args.tokenId.toString();
      }

      // Get vault details
      const vault = await contract.getVault(tokenId || 0);
      const tokenURI = await contract.tokenURI(tokenId || 0);

      setMintedNFT({
        tokenId: tokenId || '0',
        documentHash: vault.documentHash,
        message: vault.message,
        signer: vault.signer,
        timestamp: vault.timestamp,
        tokenURI,
        txHash: receipt.hash,
      });

      toast.success('Vault created successfully!', { id: toastId });
    } catch (error) {
      console.error('Error minting vault:', error);
      const errorMessage = error.reason || error.message || 'Failed to create vault';
      toast.error(errorMessage, { id: toastId });
    } finally {
      setIsMinting(false);
    }
  };

  const handleCopy = async (text, label) => {
    const success = await copyToClipboard(text);
    if (success) {
      toast.success(`${label} copied to clipboard!`);
    }
  };

  const handleReset = () => {
    setFile(null);
    setImage(null);
    setMessage('');
    setDocumentHash('');
    setMintedNFT(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-7xl mb-6 inline-block"
          >
            🔐
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 glow-text">
              Create Your Vault
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Upload your document and optional image to create an immutable, timestamped proof on the Ethereum blockchain
          </p>
        </motion.div>

      {!mintedNFT ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8"
        >
          {/* File Upload */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Document
            </label>
            <div className="relative">
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
                disabled={isMinting}
              />
              <label
                htmlFor="file-upload"
                className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-primary-500 transition-colors"
              >
                {file ? (
                  <div className="text-center">
                    <p className="text-primary-500 font-semibold">📄 {file.name}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-600 font-semibold">Click to upload document</p>
                    <p className="text-sm text-gray-400 mt-1">Any file type supported</p>
                  </div>
                )}
              </label>
            </div>
            {isHashing && (
              <p className="text-sm text-primary-500 mt-2 animate-pulse">Hashing document...</p>
            )}
          </div>

          {/* NFT Image Upload (Optional) */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              NFT Image (Optional)
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="image-upload"
                disabled={isMinting}
              />
              <label
                htmlFor="image-upload"
                className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-primary-500 transition-colors"
              >
                {image ? (
                  <div className="text-center">
                    <p className="text-primary-500 font-semibold">🖼️ {image.name}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {(image.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-600 font-semibold">Click to upload image</p>
                    <p className="text-sm text-gray-400 mt-1">PNG, JPG, GIF (will be compressed if &gt;512KB)</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Document Hash Display */}
          {documentHash && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6"
            >
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Document Hash (SHA-256)
              </label>
              <div
                onClick={() => handleCopy(documentHash, 'Hash')}
                className="wallet-address break-all"
              >
                {documentHash}
              </div>
            </motion.div>
          )}

          {/* Message Input */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Your Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter a note, declaration, or quote to accompany your vault..."
              className="input-field min-h-[120px] resize-none"
              disabled={isMinting}
              maxLength={500}
            />
            <p className="text-xs text-gray-400 mt-2 text-right">
              {message.length}/500 characters
            </p>
          </div>

          {/* Connected Wallet Info */}
          {account && (
            <div className="mb-6 p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Minting as:</p>
              <p className="font-mono text-sm text-primary-500">{account}</p>
            </div>
          )}

          {/* Mint Button */}
          <button
            onClick={handleMint}
            disabled={!file || !documentHash || !message.trim() || isMinting || !account}
            className="btn-primary w-full text-lg"
          >
            {isMinting ? '⏳ Minting...' : '🔐 Mint Soulbound Vault'}
          </button>

          {!account && (
            <p className="text-center text-sm text-gray-500 mt-4">
              Please connect your wallet to mint
            </p>
          )}
        </motion.div>
      ) : (
        /* Success View */
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8"
        >
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">✅</div>
            <h2 className="text-3xl font-bold text-primary-500 mb-2">
              Vault Created Successfully!
            </h2>
            <p className="text-gray-600">Your document is now immortalized on-chain</p>
          </div>

          <div className="space-y-4">
            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Token ID</p>
              <p className="text-2xl font-bold text-primary-500">#{mintedNFT.tokenId}</p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Document Hash</p>
              <p
                onClick={() => handleCopy(mintedNFT.documentHash, 'Hash')}
                className="wallet-address break-all"
              >
                {mintedNFT.documentHash}
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Your Message</p>
              <p className="text-gray-700 italic">"{mintedNFT.message}"</p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Signer</p>
              <p
                onClick={() => handleCopy(mintedNFT.signer, 'Address')}
                className="wallet-address"
              >
                {mintedNFT.signer}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <a
                  href={getEtherscanUrl(CONTRACT_ADDRESS, 'token', mintedNFT.tokenId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 text-center"
                >
                  View NFT 🖼️
                </a>
                <a
                  href={getEtherscanUrl(mintedNFT.txHash, 'tx')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 text-center"
                >
                  View TX 🔗
                </a>
              </div>
              <button onClick={handleReset} className="btn-primary w-full">
                Create Another 🔐
              </button>
            </div>
          </div>
        </motion.div>
      )}
      </motion.div>
    </div>
  );
};

export default Vault;

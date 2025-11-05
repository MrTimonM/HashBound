import { useState } from 'react';
import { motion } from 'framer-motion';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';
import { CONTRACT_ADDRESS, CONTRACT_ABI, SEPOLIA_RPC_URLS } from '../config/contract';
import { formatDate, copyToClipboard, getEtherscanUrl } from '../utils/helpers';

const Search = () => {
  const [searchType, setSearchType] = useState('tokenId'); // 'tokenId' or 'hash'
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);
  const [nftMetadata, setNftMetadata] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a search query');
      return;
    }

    if (CONTRACT_ADDRESS === "YOUR_CONTRACT_ADDRESS_HERE") {
      toast.error('Contract not deployed yet. Please deploy the contract first.');
      return;
    }

    setIsSearching(true);
    setError('');
    setResult(null);

    try {
      // Use public RPC
      const provider = new ethers.JsonRpcProvider(SEPOLIA_RPC_URLS[0]);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

      let vault;
      let tokenId;

      if (searchType === 'tokenId') {
        tokenId = searchQuery;
        vault = await contract.getVault(tokenId);
      } else {
        // Search by hash
        vault = await contract.getVaultByHash(searchQuery);
        // Get tokenId from hash mapping
        tokenId = await contract.hashToTokenId(searchQuery);
        tokenId = tokenId.toString();
      }

      // Get token URI
      const tokenURI = await contract.tokenURI(tokenId);

      setResult({
        tokenId,
        documentHash: vault.documentHash,
        message: vault.message,
        signer: vault.signer,
        timestamp: vault.timestamp,
        tokenURI,
      });

      // Fetch metadata from IPFS if available
      if (tokenURI.startsWith('ipfs://')) {
        try {
          const ipfsHash = tokenURI.replace('ipfs://', '');
          const metadataUrl = `https://gateway.pinata.cloud/ipfs/${ipfsHash}`;
          console.log('Fetching metadata from:', metadataUrl);
          const metadataResponse = await fetch(metadataUrl);
          if (metadataResponse.ok) {
            const metadata = await metadataResponse.json();
            console.log('NFT Metadata:', metadata);
            setNftMetadata(metadata);
          }
        } catch (metadataError) {
          console.error('Error fetching metadata:', metadataError);
          // Continue without metadata
        }
      } else if (tokenURI.startsWith('data:')) {
        // Handle on-chain SVG metadata
        try {
          const base64Data = tokenURI.split(',')[1];
          const jsonString = atob(base64Data);
          const metadata = JSON.parse(jsonString);
          console.log('On-chain Metadata:', metadata);
          setNftMetadata(metadata);
        } catch (error) {
          console.error('Error parsing on-chain metadata:', error);
        }
      }

      toast.success('Vault found!');
    } catch (err) {
      console.error('Search error:', err);
      setError('Vault not found or does not exist');
      toast.error('Vault not found');
    } finally {
      setIsSearching(false);
    }
  };

  const handleCopy = async (text, label) => {
    const success = await copyToClipboard(text);
    if (success) {
      toast.success(`${label} copied to clipboard!`);
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    setResult(null);
    setNftMetadata(null);
    setError('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-7xl mb-6 inline-block"
        >
          🔍
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 glow-text">
            Verify Documents
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Search and verify any vault by Token ID or Document Hash. Prove authenticity instantly.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-8"
      >
        {/* Search Type Selector */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => {
              setSearchType('tokenId');
              setSearchQuery('');
              setResult(null);
              setError('');
            }}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              searchType === 'tokenId'
                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white'
                : 'glass-card hover:bg-white/10 text-gray-700'
            }`}
          >
            🔢 Token ID
          </button>
          <button
            onClick={() => {
              setSearchType('hash');
              setSearchQuery('');
              setResult(null);
              setError('');
            }}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              searchType === 'hash'
                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white'
                : 'glass-card hover:bg-white/10 text-gray-700'
            }`}
          >
            #️⃣ Document Hash
          </button>
        </div>

        {/* Search Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            {searchType === 'tokenId' ? 'Enter Token ID' : 'Enter Document Hash'}
          </label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              searchType === 'tokenId'
                ? 'e.g., 0, 1, 2...'
                : 'e.g., 0x1234567890abcdef...'
            }
            className="input-field"
            disabled={isSearching}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          disabled={!searchQuery.trim() || isSearching}
          className="btn-primary w-full text-lg mb-4"
        >
          {isSearching ? '🔍 Searching...' : '🔍 Search Vault'}
        </button>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 glass-card rounded-lg border border-red-500/30 text-center"
          >
            <p className="text-red-400">❌ {error}</p>
          </motion.div>
        )}
      </motion.div>

      {/* Search Results */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 mt-6"
        >
          <div className="text-center mb-6">
            {/* NFT Image */}
            {nftMetadata?.image ? (
              <div className="mb-4">
                <img 
                  src={nftMetadata.image.startsWith('ipfs://') 
                    ? `https://gateway.pinata.cloud/ipfs/${nftMetadata.image.replace('ipfs://', '')}`
                    : nftMetadata.image
                  }
                  alt={nftMetadata.name || `Vault #${result.tokenId}`}
                  className="w-64 h-64 object-cover rounded-xl mx-auto border-4 border-primary-500/30 shadow-lg"
                  onError={(e) => {
                    console.error('Failed to load image:', nftMetadata.image);
                    // Fallback to emoji if image fails to load
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'block';
                  }}
                />
                <div className="text-5xl mb-3 hidden">🧿</div>
              </div>
            ) : (
              <div className="text-5xl mb-3">🧿</div>
            )}
            <h2 className="text-2xl font-bold text-primary-500">
              {nftMetadata?.name || 'Vault Found'}
            </h2>
            {nftMetadata?.description && (
              <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
                {nftMetadata.description}
              </p>
            )}
          </div>

          <div className="space-y-4">
            {/* Token ID */}
            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-400 mb-1">Token ID</p>
              <p className="text-2xl font-bold text-primary-500">#{result.tokenId}</p>
            </div>

            {/* Document Hash */}
            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-400 mb-2">Document Hash</p>
              <p
                onClick={() => handleCopy(result.documentHash, 'Hash')}
                className="wallet-address break-all"
              >
                {result.documentHash}
              </p>
            </div>

            {/* Message */}
            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-400 mb-2">Message</p>
              <p className="text-gray-200 text-lg italic leading-relaxed">
                "{result.message}"
              </p>
            </div>

            {/* Signer */}
            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-400 mb-2">Signer Wallet</p>
              <div className="flex items-center justify-between">
                <p
                  onClick={() => handleCopy(result.signer, 'Address')}
                  className="wallet-address flex-1 mr-2"
                >
                  {result.signer}
                </p>
                <a
                  href={getEtherscanUrl(result.signer, 'address')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 hover:text-primary-400 text-sm"
                >
                  View on Etherscan →
                </a>
              </div>
            </div>

            {/* Timestamp */}
            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-400 mb-1">Created On</p>
              <p className="text-gray-200 font-semibold">
                {formatDate(Number(result.timestamp))}
              </p>
            </div>

            {/* NFT Details */}
            <div className="p-4 glass-card rounded-lg">
              <p className="text-xs text-gray-400 mb-2">NFT Details</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Standard:</span>
                  <span className="text-gray-200 font-semibold">ERC721 (Soulbound)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Transferable:</span>
                  <span className="text-red-400 font-semibold">❌ No (Soulbound)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Network:</span>
                  <span className="text-gray-200 font-semibold">Ethereum Sepolia</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-4">
              <div className="flex gap-3">
                <a
                  href={getEtherscanUrl(CONTRACT_ADDRESS, 'token', result.tokenId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 text-center"
                >
                  View NFT 🖼️
                </a>
                <a
                  href={getEtherscanUrl(CONTRACT_ADDRESS, 'address')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 text-center"
                >
                  View Contract 📜
                </a>
              </div>
              <button onClick={handleReset} className="btn-primary w-full">
                New Search 🔍
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Search;

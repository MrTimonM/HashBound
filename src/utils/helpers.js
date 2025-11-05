/**
 * Hash a file using SHA-256
 * @param {File} file - The file to hash
 * @returns {Promise<string>} - The hex-encoded hash
 */
export const hashFile = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target.result;
        const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        resolve('0x' + hashHex);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Format an Ethereum address for display
 * @param {string} address - The address to format
 * @returns {string} - Shortened address
 */
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - Success status
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy:', error);
    return false;
  }
};

/**
 * Format timestamp to readable date
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - Formatted date string
 */
export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Get Blockscout URL for address, transaction, or token
 * @param {string} hash - Address, transaction hash, or token address
 * @param {string} type - 'address', 'tx', or 'token'
 * @param {string} tokenId - Token ID (optional, for NFTs)
 * @returns {string} - Blockscout URL
 */
export const getEtherscanUrl = (hash, type = 'address', tokenId = null) => {
  if (type === 'token' && tokenId !== null) {
    return `https://eth-sepolia.blockscout.com/token/${hash}/instance/${tokenId}`;
  }
  return `https://eth-sepolia.blockscout.com/${type}/${hash}`;
};

/**
 * Get Ethplorer URL for address
 * @param {string} address - Contract or wallet address
 * @returns {string} - Ethplorer URL
 */
export const getEthplorerUrl = (address) => {
  return `https://sepolia.ethplorer.io/address/${address}`;
};

/**
 * Get legacy Etherscan URL
 * @param {string} hash - Address or transaction hash
 * @param {string} type - 'address' or 'tx'
 * @returns {string} - Etherscan URL
 */
export const getLegacyEtherscanUrl = (hash, type = 'address') => {
  return `https://sepolia.etherscan.io/${type}/${hash}`;
};

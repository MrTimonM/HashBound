// Storcha/Pinata IPFS Configuration
// Get your API keys from: https://www.pinata.cloud/

export const PINATA_CONFIG = {
  JWT: import.meta.env.VITE_PINATA_JWT || '', // Your Pinata JWT token
  GATEWAY_URL: 'https://gateway.pinata.cloud/ipfs/', // Pinata gateway
};

// Alternative: You can also use Storcha or other IPFS providers
export const IPFS_CONFIG = {
  provider: 'pinata', // 'pinata', 'storcha', 'nft.storage', etc.
  gateway: PINATA_CONFIG.GATEWAY_URL,
};

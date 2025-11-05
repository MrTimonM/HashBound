# 🚀 Quick Start Guide - HashBound

## Prerequisites

✅ Node.js (v16 or higher)  
✅ MetaMask browser extension  
✅ Sepolia testnet ETH (from faucet)

---

## 🎯 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Compile Smart Contract
```bash
npm run compile
```

---

## 🔥 Already Deployed!

The contract is already deployed to Sepolia:

**Contract Address:** `0x12Ae8ACe6e1C8347230b07406FF158A020CD39De`

**View on Etherscan:**  
https://sepolia.etherscan.io/address/0x12Ae8ACe6e1C8347230b07406FF158A020CD39De

---

## 🌐 Run the dApp

```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

---

## 🦊 MetaMask Setup

### Add Sepolia Network to MetaMask

1. Open MetaMask
2. Click network dropdown → Add Network → Add Network Manually
3. Enter these details:

```
Network Name: Sepolia
RPC URL: https://ethereum-sepolia-rpc.publicnode.com
Chain ID: 11155111
Currency Symbol: ETH
Block Explorer: https://sepolia.etherscan.io
```

### Get Test ETH

Visit these faucets to get free Sepolia ETH:

- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia
- https://sepolia-faucet.pk910.de/

---

## 📖 How to Use HashBound

### Create a Vault

1. **Connect Wallet**
   - Click "Connect Wallet" in the navbar
   - Approve MetaMask connection
   - Ensure you're on Sepolia network

2. **Upload Document**
   - Navigate to "Vault" page
   - Click to upload any document
   - The document is hashed locally (SHA-256)
   - Your document never leaves your device!

3. **Add Message**
   - Enter a custom message (up to 500 characters)
   - This message will be stored with your vault on-chain

4. **Mint Vault**
   - Click "Mint Soulbound Vault"
   - Confirm transaction in MetaMask
   - Wait for confirmation
   - Your soulbound NFT is created!

### Search for Vaults

1. Navigate to "Search" page
2. Choose search type:
   - **Token ID**: Enter numeric ID (e.g., 0, 1, 2...)
   - **Document Hash**: Enter SHA-256 hash (0x...)
3. Click "Search Vault"
4. View vault details:
   - Document hash
   - Custom message
   - Signer wallet address
   - Creation timestamp
   - NFT metadata

---

## 🎨 Features Showcase

### 🧿 Soulbound NFTs
- Non-transferable tokens
- Permanently bound to your wallet
- Cannot be sold or transferred

### 🔐 Client-Side Hashing
- Documents are hashed locally using SHA-256
- Your files never leave your browser
- Complete privacy and security

### 💬 Personal Messages
- Add custom notes or declarations
- Messages stored on-chain with vault
- Makes each vault unique and meaningful

### 🔍 Public Verification
- Anyone can search and verify vaults
- Search by Token ID or document hash
- Transparent and trustworthy

---

## 📁 Project Structure

```
HashBound/
├── contracts/           # Smart contracts
├── scripts/            # Deployment scripts
├── src/
│   ├── components/     # React components
│   ├── context/       # Wallet context provider
│   ├── pages/         # Page components
│   ├── utils/         # Helper functions
│   └── config/        # Contract configuration
├── public/            # Static assets
└── README.md          # Full documentation
```

---

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Compile contracts
npm run compile

# Deploy to Sepolia (if needed)
npm run deploy

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🌟 Use Cases

- 📜 **Legal Documents** - Contracts, agreements
- 🎓 **Academic Records** - Degrees, certificates
- 🏥 **Medical Records** - Health documentation
- 💼 **Professional Credentials** - Licenses, certifications
- 📝 **Copyright Proofs** - Intellectual property

---

## 🔒 Security Notes

1. **Private Keys**: Never share your private key
2. **Testnet Only**: This is deployed on Sepolia testnet
3. **No Real Value**: Use only test ETH, not real ETH
4. **Client-Side Hashing**: Documents are hashed locally
5. **Soulbound**: Tokens cannot be transferred (feature, not bug!)

---

## 📞 Need Help?

- **Deployment Info**: See `DEPLOYMENT.md`
- **Full Documentation**: See `README.md`
- **Etherscan**: https://sepolia.etherscan.io/address/0x12Ae8ACe6e1C8347230b07406FF158A020CD39De

---

## 🎯 Quick Test Flow

1. ✅ Install MetaMask
2. ✅ Add Sepolia network
3. ✅ Get test ETH from faucet
4. ✅ Run `npm run dev`
5. ✅ Open http://localhost:3000
6. ✅ Connect wallet
7. ✅ Upload a test document
8. ✅ Add a message
9. ✅ Mint your vault!
10. ✅ Search for your vault

---

**HashBound** - Where Trust Meets the Chain 🧿

Built with ❤️ for DoraHacks

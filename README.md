# HashBound 🧿

**"Prove It First. Prove It Forever."**

A decentralized document vault dApp that creates soulbound NFTs on Ethereum Sepolia testnet. Each NFT represents an immutable, verifiable proof of a signed document, permanently tied to the signer's wallet.

![HashBound](https://img.shields.io/badge/Ethereum-Sepolia-blue)
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-green)
![React](https://img.shields.io/badge/React-18.3-61DAFB)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🚀 One-Line Deploy

```bash
# If you don't have Docker, install it first: https://docs.docker.com/get-docker/

# Run HashBound (use sudo on Linux if needed)
sudo docker run -d -p 3000:80 --name hashbound --restart unless-stopped mrtimonm/hashbound:latest

# If you get "name already in use" error, remove the old container first:
sudo docker rm -f hashbound
# Then run the command above again
```

Then open **http://localhost:3000** 🎉

## 🎯 Features

- **Soulbound NFTs**: Non-transferable tokens permanently bound to your wallet
- **Client-Side Hashing**: SHA-256 hashing performed locally - documents never leave your device
- **Custom Messages**: Add personal notes, declarations, or quotes to each vault
- **Public Verification**: Search vaults by Token ID or document hash
- **Immutable Proof**: On-chain storage ensures tamper-proof records
- **Public RPC**: Uses only public Ethereum Sepolia endpoints

## 🛠️ Tech Stack

### Frontend
- React 18.3 + Vite
- TailwindCSS
- Framer Motion (animations)
- ethers.js v6
- React Router DOM
- React Hot Toast

### Smart Contract
- Solidity 0.8.20
- OpenZeppelin Contracts (ERC721, Ownable)
- Hardhat
- Ethereum Sepolia Testnet

## � Quick Start with Docker (Recommended)

**The easiest way to run HashBound:**

```bash
# Pull and run from Docker Hub
docker pull mrtimonm/hashbound:latest
docker run -d -p 3000:80 --name hashbound --restart unless-stopped mrtimonm/hashbound:latest

# Access at http://localhost:3000
```

**That's it!** No configuration needed. The app is pre-configured and ready to use.

📖 For detailed Docker deployment options, see [DOCKER_GUIDE.md](./DOCKER_GUIDE.md)

---

## �📦 Manual Installation (Advanced)

If you prefer to run from source:

1. **Clone the repository**
```bash
git clone <repository-url>
cd HashBound
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
The private key is already configured in `hardhat.config.js` for deployment.

## 🚀 Usage

### Deploy Smart Contract

1. **Compile the contract**
```bash
npm run compile
```

2. **Deploy to Sepolia**
```bash
npm run deploy
```

3. **Update contract address**
After deployment, copy the contract address and update it in:
- `src/config/contract.js` (replace `YOUR_CONTRACT_ADDRESS_HERE`)

### Run Frontend

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 📝 Smart Contract

The `HashBoundVault` contract implements:

- **ERC721 Soulbound**: Modified ERC721 that disables transfers
- **Document Hashing**: Stores SHA-256 hashes on-chain
- **Custom Messages**: User messages stored in NFT metadata
- **On-Chain Metadata**: Base64-encoded JSON metadata
- **Public Search**: Query by Token ID or document hash

### Key Functions

```solidity
createVault(string documentHash, string message) → uint256
getVault(uint256 tokenId) → Vault
getVaultByHash(string documentHash) → Vault
totalVaults() → uint256
```

## 🎨 User Interface

### Pages

1. **Landing (`/`)**: Hero section with project overview
2. **Vault (`/vault`)**: Upload documents, add messages, mint NFTs
3. **Search (`/search`)**: Find vaults by Token ID or hash
4. **About (`/about`)**: Project information and documentation

## 🔐 Security Features

- **Client-Side Hashing**: Documents are hashed locally using Web Crypto API
- **Soulbound Tokens**: Cannot be transferred, ensuring authenticity
- **Public RPC**: No reliance on private infrastructure
- **MetaMask Integration**: Secure wallet connection

## 🌐 Public RPC Endpoints

The dApp uses these public Sepolia RPCs:
- `https://ethereum-sepolia.gateway.tatum.io`
- `https://ethereum-sepolia-public.nodies.app`
- `https://ethereum-sepolia-rpc.publicnode.com`

## 📱 Wallet Setup

1. Install [MetaMask](https://metamask.io/)
2. Switch to Sepolia Testnet
3. Get test ETH from [Sepolia Faucet](https://sepoliafaucet.com/)
4. Connect wallet to HashBound

## 🧪 Testing

1. Upload a test document
2. Add a custom message
3. Mint the vault NFT
4. Search for your vault using Token ID or hash
5. Verify on [Sepolia Etherscan](https://sepolia.etherscan.io/)

## 📂 Project Structure

```
HashBound/
├── contracts/              # Solidity smart contracts
│   └── HashBoundVault.sol
├── scripts/               # Deployment scripts
│   └── deploy.js
├── src/
│   ├── components/        # React components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── context/          # React context providers
│   │   └── WalletContext.jsx
│   ├── pages/            # Page components
│   │   ├── Landing.jsx
│   │   ├── Vault.jsx
│   │   ├── Search.jsx
│   │   └── About.jsx
│   ├── utils/            # Utility functions
│   │   └── helpers.js
│   ├── config/           # Configuration
│   │   └── contract.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── hardhat.config.js     # Hardhat configuration
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── package.json
```

## 🎯 Use Cases

- **Legal Documents**: Contracts, agreements, legal paperwork
- **Academic Records**: Degrees, certificates, transcripts
- **Medical Records**: Health documentation, test results
- **Professional Credentials**: Licenses, certifications
- **Intellectual Property**: Copyright proofs, patent documentation

## 🔮 Future Enhancements

- IPFS integration for metadata storage
- Batch minting functionality
- Vault collections and categories
- Mobile-responsive improvements
- Multi-language support

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built for DoraHacks
- OpenZeppelin for secure smart contract libraries
- Ethereum Foundation for Sepolia testnet
- MetaMask for wallet integration

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**HashBound** - Where Trust Meets the Chain 🧿

import { motion } from 'framer-motion';
import { CONTRACT_ADDRESS } from '../config/contract';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <motion.img
          src="/logo.png"
          alt="HashBound Logo"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="w-32 h-32 mb-6 inline-block object-contain"
        />
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 glow-text">
            About HashBound
          </span>
        </h1>
        <p className="text-2xl text-primary-400 italic mb-4">
          "Prove It First. Prove It Forever."
        </p>
        <p className="text-lg text-gray-400">
          Built with ❤️ for <span className="text-primary-500 font-semibold">NodeOps</span>
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        {/* Project Description */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-4">What is HashBound?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            HashBound is a decentralized document vault dApp that allows users to create immutable, 
            verifiable proofs of their documents on the Ethereum blockchain. Each vault is represented 
            as a soulbound NFT - a non-transferable token permanently tied to the signer's wallet address.
          </p>
          <p className="text-gray-300 leading-relaxed">
            By combining cryptographic hashing (SHA-256) with blockchain technology, HashBound ensures 
            that document proofs are authentic, tamper-proof, and eternally verifiable.
          </p>
        </div>

        {/* How It Works */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-4">How It Works</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="text-3xl">1️⃣</div>
              <div>
                <h3 className="font-bold text-gray-700 mb-1">Upload Document</h3>
                <p className="text-gray-300">
                  Select any document from your device. HashBound will generate a SHA-256 hash 
                  of your file client-side - your document never leaves your device.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">2️⃣</div>
              <div>
                <h3 className="font-bold text-gray-700 mb-1">Add Personal Message</h3>
                <p className="text-gray-300">
                  Include a custom message, note, or declaration that will be stored with your vault, 
                  making it meaningful and personalized.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">3️⃣</div>
              <div>
                <h3 className="font-bold text-gray-700 mb-1">Mint Soulbound NFT</h3>
                <p className="text-gray-300">
                  Connect your wallet and mint the vault. This creates an ERC721 soulbound NFT 
                  that's permanently tied to your address and cannot be transferred.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">4️⃣</div>
              <div>
                <h3 className="font-bold text-gray-700 mb-1">Verify Anytime</h3>
                <p className="text-gray-300">
                  Anyone can search for your vault using the Token ID or document hash to verify 
                  authenticity, view the message, and confirm the signer.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-4">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">🔗</div>
              <h3 className="font-bold text-gray-700 mb-1">Soulbound NFTs</h3>
              <p className="text-sm text-gray-300">
                Non-transferable tokens permanently bound to your wallet, ensuring authenticity 
                and preventing fraud.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">🔒</div>
              <h3 className="font-bold text-gray-700 mb-1">Immutable Proof</h3>
              <p className="text-sm text-gray-300">
                Document hashes stored on-chain provide cryptographic proof that cannot be 
                altered or deleted.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">🔐</div>
              <h3 className="font-bold text-gray-700 mb-1">Client-Side Hashing</h3>
              <p className="text-sm text-gray-300">
                Your documents are hashed locally in your browser - they never leave your device.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">💬</div>
              <h3 className="font-bold text-gray-700 mb-1">Custom Messages</h3>
              <p className="text-sm text-gray-300">
                Add personal messages to your vaults, making each document meaningful and unique.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">🔍</div>
              <h3 className="font-bold text-gray-700 mb-1">Public Verification</h3>
              <p className="text-sm text-gray-300">
                Anyone can search and verify vaults by Token ID or document hash.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">🌐</div>
              <h3 className="font-bold text-gray-700 mb-1">Decentralized</h3>
              <p className="text-sm text-gray-300">
                Built on Ethereum with public RPCs - no centralized servers or databases.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-4">Technical Stack</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold text-gray-700 mb-2">Frontend</h3>
              <ul className="space-y-1 text-gray-300">
                <li>• React + Vite</li>
                <li>• TailwindCSS</li>
                <li>• Framer Motion</li>
                <li>• ethers.js v6</li>
                <li>• React Router</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-gray-700 mb-2">Smart Contract</h3>
              <ul className="space-y-1 text-gray-300">
                <li>• Solidity 0.8.20</li>
                <li>• OpenZeppelin ERC721</li>
                <li>• Hardhat</li>
                <li>• Ethereum Sepolia</li>
                <li>• On-chain metadata</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contract Info */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-4">Contract Information</h2>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Network</p>
              <p className="text-gray-700 font-semibold">Ethereum Sepolia Testnet</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Contract Address</p>
              <p className="font-mono text-sm text-primary-500 break-all">
                {CONTRACT_ADDRESS === "YOUR_CONTRACT_ADDRESS_HERE" 
                  ? "Deploy the contract to see the address here" 
                  : CONTRACT_ADDRESS}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Token Standard</p>
              <p className="text-gray-700 font-semibold">ERC721 (Modified - Soulbound)</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Token Name</p>
              <p className="text-gray-700 font-semibold">HashBound Vault (HBOUND)</p>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-4">Use Cases</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">📜</div>
              <h3 className="font-bold text-gray-700 mb-1">Legal Documents</h3>
              <p className="text-sm text-gray-300">
                Create immutable proofs of contracts, agreements, and legal paperwork.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">🎓</div>
              <h3 className="font-bold text-gray-700 mb-1">Academic Records</h3>
              <p className="text-sm text-gray-300">
                Verify degrees, certificates, and academic achievements.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">🏥</div>
              <h3 className="font-bold text-gray-700 mb-1">Medical Records</h3>
              <p className="text-sm text-gray-300">
                Prove authenticity of medical documents and health records.
              </p>
            </div>

            <div className="p-4 glass-card rounded-lg">
              <div className="text-2xl mb-2">💼</div>
              <h3 className="font-bold text-gray-700 mb-1">Professional Credentials</h3>
              <p className="text-sm text-gray-300">
                Verify certifications, licenses, and work documentation.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="glass-card p-6 text-center">
          <p className="text-gray-300 italic">
            Built with ❤️ for <span className="text-primary-500 font-semibold">NodeOps</span> • Ethereum Sepolia Testnet
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default About;

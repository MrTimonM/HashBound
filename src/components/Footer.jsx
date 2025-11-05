import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="glass-card m-4 mt-8 p-6"
    >
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-center space-x-3 mb-3">
          <img src="/logo.png" alt="HashBound Logo" className="w-8 h-8 object-contain" />
          <p className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
            HashBound
          </p>
        </div>
        <p className="text-gray-500 text-sm mb-4 italic">
          "Prove It First. Prove It Forever."
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
          <a
            href="https://sepolia.etherscan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-500 transition-colors"
          >
            Sepolia Etherscan
          </a>
          <span>•</span>
          <a
            href="https://docs.openzeppelin.com/contracts/5.x/erc721"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-500 transition-colors"
          >
            ERC721 Docs
          </a>
          <span>•</span>
          <p className="font-semibold text-primary-400">Built for NodeOps</p>
        </div>
        <div className="mt-4 text-xs text-gray-400">
          <p>© 2025 HashBound. Ethereum Sepolia Testnet.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import { formatAddress } from '../utils/helpers';
import { Shield } from 'lucide-react';

const Navbar = () => {
  const { account, connectWallet, disconnectWallet, isConnecting } = useWallet();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass-card m-4 p-4 sticky top-4 z-50 shadow-xl"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <motion.img
            src="/logo.png"
            alt="HashBound Logo"
            className="w-12 h-12 object-contain"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          />
          <div>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600 glow-text">
              HashBound
            </h1>
            <p className="text-xs text-gray-400 italic">Prove It First. Forever.</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-2">
          <Link
            to="/vault"
            className="px-4 py-2 rounded-lg text-gray-300 hover:text-primary-400 hover:bg-gray-800/50 transition-all font-medium"
          >
            🔐 Vault
          </Link>
          <Link
            to="/search"
            className="px-4 py-2 rounded-lg text-gray-300 hover:text-primary-400 hover:bg-gray-800/50 transition-all font-medium"
          >
            🔍 Search
          </Link>
          <Link
            to="/about"
            className="px-4 py-2 rounded-lg text-gray-300 hover:text-primary-400 hover:bg-gray-800/50 transition-all font-medium"
          >
            📖 About
          </Link>
        </div>

        {/* Wallet Connection */}
        <div>
          {account ? (
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 glass-card rounded-lg border border-primary-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="text-xs text-gray-400">Connected</p>
                  <p className="font-mono text-sm text-primary-400 font-semibold">
                    {formatAddress(account)}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={disconnectWallet}
                className="btn-secondary py-2 px-4 text-sm"
              >
                Disconnect
              </motion.button>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={connectWallet}
              disabled={isConnecting}
              className="btn-primary py-2 px-6 flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </motion.button>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

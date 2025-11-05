import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { Newspaper, Award, Scale, Camera, BookOpen, Users, Shield, Lock, FileCheck, Zap, ArrowRight, Check } from 'lucide-react';

const Landing = () => {
  const { account, connectWallet } = useWallet();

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

  const useCases = [
    {
      icon: <Newspaper className="w-8 h-8" />,
      title: 'Independent Journalists',
      description: 'Timestamp your investigative work to prove you discovered the story first. Protect your sources and maintain credibility with immutable proof.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Academic Researchers',
      description: 'Establish priority for your research findings and discoveries. Protect your intellectual property before publication.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: 'Legal Professionals',
      description: 'Create tamper-proof evidence trails. Time-stamp legal documents, contracts, and discovery materials with blockchain certainty.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: 'Content Creators',
      description: 'Prove original ownership of your creative works. Protect against plagiarism and establish copyright claims before publishing.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Whistleblowers',
      description: 'Securely timestamp sensitive documents. Prove you had the information at a specific point in time without revealing your identity.',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Business Agreements',
      description: 'Create immutable records of contracts, NDAs, and business agreements. Establish proof of terms before execution.',
      gradient: 'from-yellow-500 to-orange-500'
    }
  ];

  const features = [
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Immutable Proof',
      description: 'Documents hashed and stored on-chain with permanent cryptographic verification'
    },
    {
      icon: <Lock className="w-10 h-10" />,
      title: 'Soulbound NFTs',
      description: 'Non-transferable tokens ensure authenticity and prevent fraud'
    },
    {
      icon: <FileCheck className="w-10 h-10" />,
      title: 'Easy Verification',
      description: 'Anyone can verify document authenticity by searching the document hash'
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'Lightning Fast',
      description: 'Create and verify vaults in seconds with optimized smart contracts'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient Background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950/30">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative max-w-7xl mx-auto px-4 py-20 md:py-32"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.img
              src="/logo.png"
              alt="HashBound Logo"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 3, -3, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-32 h-32 md:w-40 md:h-40 mb-8 inline-block object-contain"
            />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 glow-text">
                HashBound
              </span>
            </h1>
            <p className="text-2xl md:text-4xl text-gray-300 font-light mb-4">
              Immutable Document Timestamp Vault
            </p>
            <p className="text-lg md:text-xl text-primary-400 italic mb-12">
              "Prove It First. Prove It Forever."
            </p>
            
            <motion.div variants={itemVariants} className="max-w-3xl mx-auto mb-12">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Create cryptographic proof of your documents on the Ethereum blockchain.
                Soulbound NFTs that establish <span className="text-primary-400 font-semibold">when</span> you had it,
                <span className="text-primary-400 font-semibold"> who</span> certified it, and
                <span className="text-primary-400 font-semibold"> why</span> it matters.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center">
              {account ? (
                <Link to="/vault" className="btn-primary text-lg px-10 py-5 flex items-center gap-3 justify-center group">
                  Create Vault 🔐
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <button onClick={connectWallet} className="btn-primary text-lg px-10 py-5 flex items-center gap-3 justify-center group">
                  Connect Wallet
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
              <Link to="/search" className="btn-secondary text-lg px-10 py-5 flex items-center gap-3 justify-center">
                Verify Documents 🔍
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Use Cases Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              Who Needs <span className="text-primary-500">HashBound</span>?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From breaking news to breakthrough research, establish irrefutable proof of your work
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-8 hover:shadow-2xl transition-all duration-300 border-l-4 border-transparent hover:border-primary-500"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${useCase.gradient} text-white mb-4`}>
                  {useCase.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-100 mb-3">{useCase.title}</h3>
                <p className="text-gray-400 leading-relaxed">{useCase.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 py-20 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
                Built for <span className="text-primary-500">Trust</span>
              </h2>
              <p className="text-xl text-gray-400">
                Enterprise-grade security meets blockchain permanence
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className="inline-flex p-6 rounded-3xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 text-primary-400 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-100 mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              Simple. Secure. <span className="text-primary-500">Permanent.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={itemVariants} className="glass-card p-8 text-center">
              <div className="text-5xl font-bold text-primary-500 mb-4">01</div>
              <h3 className="text-2xl font-bold text-gray-100 mb-4">Upload & Hash</h3>
              <p className="text-gray-400 mb-4">
                Upload your document and optional image. We generate a SHA-256 hash locally - your file never leaves your device.
              </p>
              <div className="flex items-center justify-center gap-2 text-primary-400">
                <Check className="w-5 h-5" />
                <span className="text-sm">Client-side only</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-8 text-center">
              <div className="text-5xl font-bold text-primary-500 mb-4">02</div>
              <h3 className="text-2xl font-bold text-gray-100 mb-4">Create Vault</h3>
              <p className="text-gray-400 mb-4">
                Mint a soulbound NFT with your document hash, timestamp, and metadata stored on IPFS and blockchain.
              </p>
              <div className="flex items-center justify-center gap-2 text-primary-400">
                <Check className="w-5 h-5" />
                <span className="text-sm">Immutable forever</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-8 text-center">
              <div className="text-5xl font-bold text-primary-500 mb-4">03</div>
              <h3 className="text-2xl font-bold text-gray-100 mb-4">Verify Anytime</h3>
              <p className="text-gray-400 mb-4">
                Anyone can verify your document by uploading it. The hash match proves you had it first.
              </p>
              <div className="flex items-center justify-center gap-2 text-primary-400">
                <Check className="w-5 h-5" />
                <span className="text-sm">Publicly verifiable</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-950 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto px-4"
        >
          <motion.div variants={itemVariants} className="glass-card p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">Sepolia</p>
                <p className="text-gray-400 text-sm md:text-base">Ethereum Network</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">ERC-721</p>
                <p className="text-gray-400 text-sm md:text-base">NFT Standard</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary-500 mb-2 whitespace-nowrap">SHA-256</p>
                <p className="text-gray-400 text-sm md:text-base whitespace-nowrap">Cryptographic Hash</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">IPFS</p>
                <p className="text-gray-400 text-sm md:text-base whitespace-nowrap">Decentralized Storage</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Final CTA */}
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
              Ready to Establish <span className="text-primary-500">Proof</span>?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Join the future of document verification. Secure your intellectual property today.
            </p>
            {account ? (
              <Link to="/vault" className="btn-primary text-xl px-12 py-6 inline-flex items-center gap-3 group">
                Create Your First Vault
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <button onClick={connectWallet} className="btn-primary text-xl px-12 py-6 inline-flex items-center gap-3 group">
                Get Started Now
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;

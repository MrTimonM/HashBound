import "@nomicfoundation/hardhat-toolbox";

/** @type import('hardhat/config').HardhatUserConfig */
export default {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      },
      viaIR: true
    }
  },
  networks: {
    sepolia: {
      url: "https://ethereum-sepolia-rpc.publicnode.com",
      accounts: ["2ddd5a7d35e26fdf843dd980f7ec01f72f107e5c7ae0f292d04f1623e0a03fc2"],
      chainId: 11155111
    }
  },
  etherscan: {
    apiKey: {
      sepolia: "PXUEZKT5X47XU8C4T3DMCE3YWKBV6NNQM4" // Free public API key for testing
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};

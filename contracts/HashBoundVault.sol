// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Base64.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/**
 * @title HashBoundVault
 * @dev Soulbound NFT contract for immutable document vaulting
 * Where Trust Meets the Chain 🧿
 */
contract HashBoundVault is ERC721, ERC721URIStorage, Ownable {
    using Strings for uint256;

    uint256 private _tokenIdCounter;

    struct Vault {
        string documentHash;
        string message;
        address signer;
        uint256 timestamp;
    }

    mapping(uint256 => Vault) public vaults;
    mapping(string => uint256) public hashToTokenId;
    mapping(string => bool) public hashExists;

    event VaultCreated(
        uint256 indexed tokenId,
        address indexed signer,
        string documentHash,
        string message,
        uint256 timestamp
    );

    constructor() ERC721("HashBound Vault", "HBOUND") Ownable(msg.sender) {}

    /**
     * @dev Mints a new soulbound vault NFT with IPFS metadata
     * @param documentHash The SHA-256 hash of the document
     * @param message Custom message from the signer
     * @param metadataURI IPFS URI for metadata (ipfs://...)
     */
    function createVault(
        string memory documentHash,
        string memory message,
        string memory metadataURI
    ) public returns (uint256) {
        require(bytes(documentHash).length > 0, "Document hash cannot be empty");
        require(bytes(message).length > 0, "Message cannot be empty");
        require(!hashExists[documentHash], "Document already vaulted");

        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        // Store vault data
        vaults[tokenId] = Vault({
            documentHash: documentHash,
            message: message,
            signer: msg.sender,
            timestamp: block.timestamp
        });

        hashToTokenId[documentHash] = tokenId;
        hashExists[documentHash] = true;

        // Mint NFT
        _safeMint(msg.sender, tokenId);

        // Set IPFS metadata URI or generate on-chain if empty
        if (bytes(metadataURI).length > 0) {
            _setTokenURI(tokenId, metadataURI);
        } else {
            string memory uri = generateTokenURI(tokenId);
            _setTokenURI(tokenId, uri);
        }

        emit VaultCreated(tokenId, msg.sender, documentHash, message, block.timestamp);

        return tokenId;
    }

    /**
     * @dev Generates on-chain JSON metadata with SVG image
     */
    function generateTokenURI(uint256 tokenId) internal view returns (string memory) {
        Vault memory vault = vaults[tokenId];

        // Generate simple SVG image
        string memory svg = Base64.encode(bytes(string(abi.encodePacked(
            '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">',
            '<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">',
            '<stop offset="0%" style="stop-color:#667eea"/><stop offset="100%" style="stop-color:#764ba2"/></linearGradient></defs>',
            '<rect width="500" height="500" fill="url(#g)"/>',
            '<text x="250" y="150" font-size="80" text-anchor="middle" fill="white">',unicode'🧿','</text>',
            '<text x="250" y="230" font-size="32" font-weight="bold" text-anchor="middle" fill="white">HashBound Vault</text>',
            '<text x="250" y="280" font-size="24" text-anchor="middle" fill="#e0e0e0">#',tokenId.toString(),'</text>',
            '<text x="250" y="350" font-size="16" text-anchor="middle" fill="white">',unicode'🔒 Soulbound NFT','</text>',
            '<text x="250" y="420" font-size="14" text-anchor="middle" fill="rgba(255,255,255,0.7)">Where Trust Meets the Chain</text>',
            '</svg>'
        ))));

        string memory json = string(abi.encodePacked(
            '{"name":"HashBound Vault #',tokenId.toString(),
            '","description":"Soulbound NFT vault with cryptographic proof of document authenticity. Cannot be transferred.",',
            '"image":"data:image/svg+xml;base64,',svg,'","attributes":[',
            '{"trait_type":"Document Hash","value":"',vault.documentHash,'"},',
            '{"trait_type":"Signer","value":"',Strings.toHexString(uint160(vault.signer), 20),'"},',
            '{"trait_type":"Message","value":"',vault.message,'"},',
            '{"trait_type":"Soulbound","value":"Yes"},',
            '{"trait_type":"Timestamp","value":',vault.timestamp.toString(),'}]}'
        ));

        return string(abi.encodePacked("data:application/json;base64,",Base64.encode(bytes(json))));
    }

    /**
     * @dev Get vault details by token ID
     */
    function getVault(uint256 tokenId) public view returns (Vault memory) {
        require(_ownerOf(tokenId) != address(0), "Vault does not exist");
        return vaults[tokenId];
    }

    /**
     * @dev Get vault details by document hash
     */
    function getVaultByHash(string memory documentHash) public view returns (Vault memory) {
        uint256 tokenId = hashToTokenId[documentHash];
        require(_ownerOf(tokenId) != address(0), "Vault not found");
        return vaults[tokenId];
    }

    /**
     * @dev Get total number of vaults created
     */
    function totalVaults() public view returns (uint256) {
        return _tokenIdCounter;
    }

    // === SOULBOUND: Disable transfers ===

    function _update(
        address to,
        uint256 tokenId,
        address auth
    ) internal virtual override returns (address) {
        address from = _ownerOf(tokenId);
        
        // Allow minting (from == address(0))
        // Block all transfers (from != address(0) && to != address(0))
        require(
            from == address(0) || to == address(0),
            "HashBound: Soulbound tokens cannot be transferred"
        );

        return super._update(to, tokenId, auth);
    }

    function approve(address, uint256) public pure override(ERC721, IERC721) {
        revert("HashBound: Soulbound tokens cannot be approved");
    }

    function setApprovalForAll(address, bool) public pure override(ERC721, IERC721) {
        revert("HashBound: Soulbound tokens cannot be approved");
    }

    // === Required overrides ===

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}

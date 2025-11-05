# 🧿 HashBound - Visual User Guide

## Welcome to HashBound!
**"Where Trust Meets the Chain"**

This guide will walk you through using HashBound to create your first soulbound document vault.

---

## 🦊 Step 1: Setup MetaMask

### Install MetaMask
1. Visit https://metamask.io/
2. Download and install the browser extension
3. Create a new wallet or import existing one
4. **IMPORTANT:** Save your seed phrase securely!

### Add Sepolia Network
1. Open MetaMask
2. Click the network dropdown (top left)
3. Click "Add Network"
4. Select "Add a network manually"
5. Enter these details:

```
Network Name: Sepolia
New RPC URL: https://ethereum-sepolia-rpc.publicnode.com
Chain ID: 11155111
Currency Symbol: ETH
Block Explorer URL: https://sepolia.etherscan.io
```

6. Click "Save"
7. Switch to Sepolia network

### Get Test ETH
1. Visit https://sepoliafaucet.com/
2. Enter your wallet address
3. Complete captcha and request ETH
4. Wait for confirmation (usually 1-2 minutes)
5. Check MetaMask - you should see ~0.5 SepoliaETH

**Alternative Faucets:**
- https://www.alchemy.com/faucets/ethereum-sepolia
- https://sepolia-faucet.pk910.de/

---

## 💻 Step 2: Run HashBound

### Terminal Commands
```bash
# Navigate to project
cd /home/olaf/Dorahacks/NodeOps/HashBound

# Install dependencies (first time only)
npm install

# Start the application
npm run dev
```

### Access the dApp
Open your browser and go to: **http://localhost:3000**

---

## 🏠 Step 3: Landing Page

You'll see:
- 🧿 Large HashBound logo (animated)
- Welcome message
- "Where Trust Meets the Chain" slogan
- Two main buttons:
  - **"Vault Now"** (if wallet connected)
  - **"Connect Wallet"** (if not connected)
  - **"Search Vaults"**

### Connect Your Wallet
1. Click **"Connect Wallet"** button (top right)
2. MetaMask popup appears
3. Select your account
4. Click **"Next"** then **"Connect"**
5. If wrong network: MetaMask will ask to switch to Sepolia
6. You're connected! ✅

Your wallet address will appear in the navbar:
```
Connected
0xa251...C214
```

---

## 🔐 Step 4: Create Your First Vault

### Navigate to Vault Page
Click **"Vault"** in the navbar or **"Vault Now"** button

### Upload a Document
1. You'll see a dashed box: "Click to upload document"
2. Click the box
3. Choose ANY file from your computer:
   - PDF, TXT, DOC, PNG, JPG, ZIP, etc.
   - Any size (but smaller is faster)
4. File uploads and is automatically hashed
5. You'll see:
   ```
   📄 your-document.pdf
   123.45 KB
   ```
6. Below it, your document hash appears:
   ```
   Document Hash (SHA-256)
   0x1234567890abcdef... (64 characters)
   ```

**🔒 PRIVACY NOTE:** Your document is hashed locally in your browser. It NEVER leaves your computer!

### Add Your Message
1. Scroll to "Your Message" field
2. Enter a custom message (up to 500 characters):
   ```
   Examples:
   - "Legal contract signed on Nov 4, 2025"
   - "My college degree certificate"
   - "Copyright proof for my artwork"
   - "Medical records backup"
   ```
3. Character counter shows: `X/500 characters`

### Mint Your Vault
1. Verify your wallet address is shown:
   ```
   Minting as:
   0xa2514d3526684D9E822d70894DEB3EB96C89C214
   ```
2. Click **"🔐 Mint Soulbound Vault"** button
3. MetaMask popup appears
4. Review transaction details:
   - Gas fee: ~0.001 ETH
   - To: HashBound Contract
5. Click **"Confirm"**
6. Wait for transaction...
7. Toast notification: "Transaction submitted..."
8. Wait for confirmation (10-30 seconds)

### Success! 🎉
You'll see:
```
✅
Vault Created Successfully!
Your document is now immortalized on-chain

Token ID: #0
Document Hash: 0x1234...
Your Message: "..."
Signer: 0xa251...C214
```

Two buttons appear:
- **"View on Etherscan"** - See your transaction
- **"Create Another"** - Make another vault

---

## 🔍 Step 5: Search for Vaults

### Navigate to Search Page
Click **"Search"** in the navbar

### Choose Search Type
Two buttons:
- **🔢 Token ID** - Search by NFT number
- **#️⃣ Document Hash** - Search by hash

### Search by Token ID
1. Click **"Token ID"** button
2. Enter a number: `0`, `1`, `2`, etc.
3. Click **"🔍 Search Vault"**
4. Results appear instantly!

### Search by Document Hash
1. Click **"Document Hash"** button
2. Paste the hash (from your vault creation):
   ```
   0x1234567890abcdef...
   ```
3. Click **"🔍 Search Vault"**
4. Results appear!

### View Results
You'll see:
```
🧿
Vault Found

Token ID: #0

Document Hash:
0x1234567890abcdef... [Click to copy]

Message:
"Your custom message here"

Signer Wallet:
0xa2514d3526684D9E822d70894DEB3EB96C89C214
[View on Etherscan →]

Created On:
November 4, 2025, 12:34 PM

NFT Details:
Standard: ERC721 (Soulbound)
Transferable: ❌ No (Soulbound)
Network: Ethereum Sepolia
```

### Actions
- **Click addresses/hashes** - Copies to clipboard
- **"View Contract"** - Opens contract on Etherscan
- **"New Search"** - Search again

---

## 📚 Step 6: Learn More

### Navigate to About Page
Click **"About"** in the navbar

You'll find:
- What is HashBound?
- How it works (4 steps)
- Key features
- Technical stack
- Use cases
- Contract information

---

## 💡 Tips & Tricks

### Document Hashing
- **Same document = Same hash** (every time)
- Change 1 byte = Completely different hash
- Use this to verify document authenticity!

### Messages
- Be descriptive but concise
- Include dates, context, purpose
- Messages are public - don't include private info!

### Soulbound Tokens
- Cannot be transferred or sold
- Permanently tied to your wallet
- Cannot be approved to others
- This is a FEATURE for authenticity!

### Gas Fees
- Minting costs ~0.001-0.002 ETH on Sepolia
- Searching is FREE (read-only)
- Keep some ETH for gas

### Copy Features
- Click any address to copy
- Click any hash to copy
- Toast confirms: "Copied to clipboard!"

---

## ⚠️ Important Notes

### This is a Testnet
- Uses Sepolia (test network)
- Not real Ethereum mainnet
- Sepolia ETH has no real value
- Safe to experiment!

### Security
- Never share your private key
- Never share your seed phrase
- Only use test ETH on Sepolia
- Documents are hashed locally (private)

### Browser Requirements
- Modern browser (Chrome, Firefox, Edge, Brave)
- MetaMask installed
- JavaScript enabled
- Internet connection

---

## 🆘 Troubleshooting

### "Please install MetaMask"
→ Install MetaMask extension from metamask.io

### "Wrong network"
→ Switch to Sepolia in MetaMask

### "Insufficient funds"
→ Get test ETH from Sepolia faucet

### "Transaction failed"
→ Check you have enough gas (ETH)
→ Try increasing gas limit

### "Vault not found"
→ Check Token ID is correct
→ Check hash is complete (starts with 0x)

### "Contract not deployed"
→ Contract address should be: 0x12Ae8ACe6e1C8347230b07406FF158A020CD39De

---

## 🎯 Quick Reference

### Contract Address
```
0x12Ae8ACe6e1C8347230b07406FF158A020CD39De
```

### Etherscan Link
```
https://sepolia.etherscan.io/address/0x12Ae8ACe6e1C8347230b07406FF158A020CD39De
```

### Public RPC URLs
```
https://ethereum-sepolia.gateway.tatum.io
https://ethereum-sepolia-public.nodies.app
https://ethereum-sepolia-rpc.publicnode.com
```

### Faucets
```
https://sepoliafaucet.com/
https://www.alchemy.com/faucets/ethereum-sepolia
https://sepolia-faucet.pk910.de/
```

---

## 🎬 Example Workflow

1. ✅ Install MetaMask
2. ✅ Add Sepolia network
3. ✅ Get test ETH from faucet
4. ✅ Run `npm run dev`
5. ✅ Open http://localhost:3000
6. ✅ Click "Connect Wallet"
7. ✅ Approve MetaMask connection
8. ✅ Click "Vault Now"
9. ✅ Upload a test document
10. ✅ Add message: "My first HashBound vault!"
11. ✅ Click "Mint Soulbound Vault"
12. ✅ Confirm in MetaMask
13. ✅ Wait for success ✅
14. ✅ Click "View on Etherscan"
15. ✅ Go to "Search" page
16. ✅ Search by Token ID: 0
17. ✅ See your vault! 🎉

---

## 🎨 Visual Elements

### Color Scheme
- **Background:** Dark gradient (black to dark gray)
- **Primary:** Sky blue (#0ea5e9)
- **Accent:** Electric blue gradients
- **Text:** White to gray
- **Cards:** Glass-morphism effect

### Icons
- 🧿 Nazar amulet (evil eye) - Main logo
- 🔐 Lock - Vaulting
- 🔍 Magnifying glass - Search
- ✅ Check mark - Success
- 📄 Document - Files
- 🦊 Fox - MetaMask

### Animations
- Smooth page transitions
- Fade-in effects
- Hover animations
- Pulsing indicators
- Success celebrations

---

## 📱 Mobile Usage

HashBound is responsive! Use on:
- Desktop computers
- Laptops
- Tablets
- Mobile phones (with MetaMask app)

**Mobile Setup:**
1. Install MetaMask mobile app
2. Add Sepolia network
3. Get test ETH
4. Open HashBound in MetaMask browser
5. Follow same steps as desktop!

---

**Need more help?**
- Check `README.md` for full documentation
- See `QUICKSTART.md` for quick commands
- View `DEPLOYMENT.md` for contract details

---

**HashBound** - Where Trust Meets the Chain 🧿

*Happy Vaulting!* 🎉

#ValidNFT Documentation
	1
BACKEND (API) DOCUMENTATION	3
🔧 Configuration & Setup	3
1. package.json	3
2. .env	3
3. config/database.js or db.js	3
Core Project Structure (Predicted)	3
Major Files Changed (Backend)	4
server.js	4
routes/*.js	4
controllers/*.js	4
README.md	4
● Renaming from “XDC NFT” to “ValidNFT” in project description or install instructions.	4
FRONTEND DOCUMENTATION	4
Key Areas Changed	5
Name: "XDC NFT" ➡️ "ValidNFT"	5
All Colors: purple ➡️ blue	5
Frontend Structure	5
Major Files Changed (Frontend)	6
index.html	6
App.js	6
Navbar.js, Footer.js, Header.js	6
config.js	6
*.module.css*	6
public/logo.svg	6
README.md and /docs/	7
CONTRACT LOGIC OVERVIEW	7
SMART CONTRACT (XRC721.sol) — [Changes Made]	7
Features Implemented:	7
Final Mint Function:	8
Internal Logic:	8
Modifications Summary:	8
FRONTEND (Create-single.js) — [Changes Made]	8
UI Enhancements:	8
Wallet + Web3 Logic:	9
Mint Flow:	9
Added Success UI:	9
Mint Event Handling:	9
BACKEND (MongoDB / Express) — [Changes Made]	10
Collections Affected:	10
TokenAddItemAction Payload:	10
Changes to Support New Mint:	10
BEHAVIORAL FLOW	11
VALIDATIONS & LIMITATIONS	12
Frontend Validation:	12
Current Limitations:	12
RECOMMENDATIONS	12
Security:	12
Optimization:	12
Testing:	12










Files in the folder:
ValidNFT_Mint_Working.zip
Everything works. Only the minting workflow is a very rudimentary form design, needs to be updated and made to look better like the current XDC Marketplace Design

ValidNFT_Mint_Not_Working.zip
Contains the same Create-single.js design as the original marketplace, but the minting workflow has a bug that I wasn’t able to detect.

To change from XDC -> ETH:
Change ‘network version’ and ‘chainID’ fields in config.js to match ETH.
BACKEND (API) DOCUMENTATION
The backend appears to be an Express.js-based RESTful API that interacts with an NFT smart contract and possibly stores metadata using MongoDB.
🔧 Configuration & Setup
1. package.json
Defines dependencies like express, mongoose, dotenv, etc.
Likely updated project name from "XDC NFT" to "ValidNFT".


2. .env
Stores environment variables: e.g., PORT, MONGO_URI, INFURA_API_KEY, etc
No name or color change here, but critical for setup.


3. config/database.js or db.js
Mongoose connection to MongoDB.
No direct change due to renaming, but crucial infrastructure.



Core Project Structure (Predicted)
bash
CopyEdit
/api
  ├── server.js                # Entry point
  ├── routes/                  # Express route handlers
  ├── controllers/             # Logic for each API route
  ├── models/                  # Mongoose schemas
  ├── middleware/              # Auth, error handling
  └── config/                  # DB and app config


Major Files Changed (Backend)
server.js 
Updated logging messages or response messages from "XDC NFT" to "ValidNFT".
routes/*.js


controllers/*.js
Response JSONs or log messages that contained branding
models/*.js
Changed all Schema definitions or collection names
README.md
Renaming from “XDC NFT” to “ValidNFT” in project description or install instructions.





FRONTEND DOCUMENTATION
This is likely a React.js (or Next.js) frontend that interacts with the backend and a smart contract via web3.

Key Areas Changed
 Name: "XDC NFT" ➡️ "ValidNFT"
Affects:
Component titles
Headers, footers
Meta tags


HTML title
Logos and favicon alt text


All Colors: purple ➡️ blue
Affects:
CSS, Tailwind, or SCSS files
Component styling
Buttons, headers, and backgrounds



Frontend Structure
bash
CopyEdit
/frontend
  ├── public/                   # Static assets (logos, favicon)
  ├── src/
  │   ├── components/           # UI components
  │   ├── pages/ or views/      # React pages or routes
  │   ├── styles/               # Global CSS or Tailwind config
  │   ├── App.js / App.jsx      # Main component
  │   ├── index.js              # Entry point
  │   └── config.js             # API endpoints, constants


Major Files Changed (Frontend)
index.html
Updated <title>ValidNFT</title>
Meta descriptions, favicons, etc.


App.js 
Navbar.js, Footer.js, Header.js
UI branding updated to reflect “ValidNFT” in menus and headers.


config.js 
If project name is referenced or used in branding text, updated here.


*.module.css*
Changed color palette:


Example (Tailwind):

 js
CopyEdit
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6', // blue-500
      }
    }
  }
}


public/logo.svg 
Updated branding logo


README.md and /docs/
Updated documentation to reflect new name and purpose.


ALSO REMOVED ALL DATABASES TO ALLOW FOR A CLEAN SLATE WHEN DEPLOYING THE MARKETPLACE





CONTRACT LOGIC OVERVIEW
 Network: XDC 
 Tested on: XDC Apothem Testnet
 Token Standard: ERC721-compatible (with OpenZeppelin)
This project is a decentralized NFT marketplace built with the following stack:
Smart Contracts: Solidity (XRC721 with royalty & pricing support)
Frontend: React (Material UI, Redux, Web3.js)
Backend: Node.js + Express + MongoDB (for metadata, token ownership, and collection storage)


The core functionality is centered around minting single NFTs with royalty and price metadata, uploading IPFS metadata, and syncing the blockchain with MongoDB.

SMART CONTRACT (XRC721.sol) — [Changes Made]
Features Implemented:
ERC721 + Metadata (URI) via ERC721URIStorage
Royalty Support using ERC2981
Ownership Restriction with Ownable
Price Mapping for storing NFT pricing on-chain


Final Mint Function:
solidity
CopyEdit
function mint(
  string memory tokenURI,
  address royaltyReceiver,
  uint96 royaltyFeeInBips,
  uint256 priceInWei
) public returns (uint256)

Internal Logic:
Token ID auto-increments.
tokenURI is stored for each token.
_setTokenRoyalty sets royalty receiver and percentage.
tokenPrices[tokenId] = priceInWei saves price in mapping.


Modifications Summary:
Feature
Original
After Changes
mint()
No price parameter
Now includes priceInWei
tokenPrices
Not defined
Added mapping(uint256 => uint256)
ABI Updates
Static
Regenerated with new function signature
Payable?
No
Still nonpayable – buyer must use separate payment flow


FRONTEND (Create-single.js) — [Changes Made]
 UI Enhancements:
Integrated full form validation, preview section, and modals.
Dynamic price input (with support for multiple currencies: XDC, BLKZ).
Added toggles for:
Put On Sale
Unlockable content
Auction types (Fixed Price, Timed, Unlimited)


Wallet + Web3 Logic:
Integrated MetaMask support via Web3.
Reads connected wallet address from Redux context (wallet_connect_context).


Sends mint() transaction using:
javascript
CopyEdit
contract.methods.mint(tokenURI, royaltyReceiver, royaltyFeeInBips, priceInWei) 


Mint Flow:
Upload file → store metadata to IPFS.
On success → get tokenURI.
Call mint() with:
tokenURI
royalty info
price (converted to wei)
Catch and display mint success/failure messages.


Added Success UI:
Step-by-step modal: Approve ➜ Mint ➜ (optional) Sign
toast.success() & toast.error() used throughout.


Mint Event Handling:
Listens for Transfer event to get tokenId.
Uses .topics[2] to extract from event logs.
Pushes minted token to backend DB.


BACKEND (MongoDB / Express) — [Changes Made]
Collections Affected:
collections: User NFT collections
tokens: Minted NFT metadata
owners: Token ownership and listing info


TokenAddItemAction Payload:
json
CopyEdit
{
  "Name": "My NFT",
  "ipfsimage": "Qm...",
  "Price": "10",
  "Royalities": "500",
  "Count": 1,
  "Creator": "0x...",
  "ContractAddress": "0x...",
  "collection": "OG Collection",
  ...
}

Changes to Support New Mint:
Change
Description
IPFS metadata tagging
Added support for uploading metadata to IPFS and saving the hash.
Price field
Now stored as part of Price & CoinName in DB
Dynamic royalty support
Royalties stored and enforced on-chain, reflected in DB
getUserCollection()
Fetches NFT collection list for logged-in user
CreateTokenValidationAction()
Now validates: price, royalty % limit, and media size


BEHAVIORAL FLOW
User Connects Wallet (MetaMask)

User Fills Form:
Uploads media
Enters name, royalty %, price, category
Chooses auction/sale options


IPFS Upload:
Image + JSON metadata → uploaded
Gets ipfsmeta & ipfsimage


Smart Contract Interaction:
Calls mint() with URI, price, royalty
Mints new NFT to user's address


MongoDB Sync:


Backend is called to:
Save metadata
Save ownership
Save listing status


UI Feedback:


Step-by-step modal with:
Approve ➜ Mint ➜ Confirm ➜ Done


Token displayed under “My Items”






VALIDATIONS & LIMITATIONS
Frontend Validation:
Name must not contain emoji
Price must be numeric > 0
File size < 30MB
Royalties ≤ 20%


 Current Limitations:
Limitation
Reason
Cannot edit minted NFTs
No admin update function
Price not enforced on-chain
Stored in mapping, must be read off-chain
Royalty enforcement depends on external marketplace compliance
On-chain royalty is set, but not automatically enforced on secondary sales unless handled in Router/Marketplace logic


RECOMMENDATIONS
Security:
Consider making the mint() function onlyOwner or include access control for admin-only minting (optional).


Validate royaltyReceiver address in frontend before sending.


Optimization:
Compress IPFS images before upload


Allow selecting royalty from dropdown (e.g., 0%, 5%, 10%, 15%, 20%)


Testing:
Confirm multiple devices + wallets (MetaMask on mobile, Brave) can mint.


Use https://explorer.apothem.network to trace transactions.




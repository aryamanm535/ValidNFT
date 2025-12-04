import React, { useState } from 'react';
import Web3 from 'web3';
import Web3Utils from 'web3-utils';
import SINGLE_ABI from '../ABI/XRC721.json';
import { TokenAddItemAction, TokenAddOwnerAction } from '../actions/v1/token';

const CreateSingle = () => {
  const [tokenURI, setTokenURI] = useState('');
  const [royaltyReceiver, setRoyaltyReceiver] = useState('');
  const [royaltyFee, setRoyaltyFee] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('');
  const [tokenId, setTokenId] = useState(null);

  const contractAddress = "0xc2075297c03C1531909A07FAA65bfD08B8807428";

  const handleMint = async () => {
    try {
      if (!window.ethereum) return alert("MetaMask not installed");
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      const web3 = new Web3(window.ethereum);
      const accounts = await web3.eth.getAccounts();
      const contract = new web3.eth.Contract(SINGLE_ABI.abi, contractAddress);

      const priceInWei = web3.utils.toWei(price, "ether");
      const royaltyBips = parseInt(royaltyFee);
      const checksumAddr = web3.utils.toChecksumAddress(accounts[0]);

      setStatus("⏳ Sending transaction...");
      const tx = await contract.methods
        .mint(tokenURI, royaltyReceiver, royaltyBips, priceInWei)
        .send({ from: accounts[0] });

      const newTokenId = tx.events?.Transfer?.returnValues?.tokenId;
      setTokenId(newTokenId);
      setStatus("✅ Mint successful!");

      // ✅ Backend sync like original Create-single.js with proper flags
      const TokenAddItemPayload = {
        Image: "",
        ipfsimage: tokenURI,
        Name: "NFT Name",
        Count: newTokenId,
        Description: "Created via minimal mint UI",
        Price: price,
        Royalities: royaltyFee,
        Category_label: "Uncategorized",
        Bid: false,
        Properties: "",
        Owner: checksumAddr,
        Creator: checksumAddr,
        CategoryId: "",
        Quantity: 1,
        Balance: 1,
        ContractAddress: contractAddress,
        Status: "true",
        HashValue: tx.transactionHash,
        Type: 721,
        MinimumBid: 0,
        Clocktime: "",
        EndClocktime: "",
        UnLockcontent: "",
        PutOnSale: true,
        PutOnSaleType: "FixedPrice",
        CoinName: "XDC",
        additionalImage: "",
        collection: "XDC",
        ipfsmeta: tokenURI,
        putonsalequantity: 1,
        deleted: 0,
      };

      const TokenAddOwnerPayload = {
        Count: newTokenId,
        Price: price,
        Owner: checksumAddr,
        Balance: 1,
        Quantity: 1,
        ContractAddress: contractAddress,
        Type: 721,
        tokenCreator: checksumAddr,
        HashValue: tx.transactionHash,
        CoinName: "XDC",
        Status: "true",
        collection: "XDC",
        ipfsmeta: tokenURI,
        PutOnSaleType: "FixedPrice",
        putonsalequantity: 1,
        deleted: 0,
      };

      await TokenAddItemAction(TokenAddItemPayload);
      await TokenAddOwnerAction(TokenAddOwnerPayload);

      setStatus("✅ Minted & synced to backend!");

    } catch (err) {
      console.error(err);
      setStatus("❌ Mint failed: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 600 }}>
      <h2>Create NFT (Single)</h2>
      <input
        type="text"
        placeholder="IPFS URI"
        value={tokenURI}
        onChange={(e) => setTokenURI(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <input
        type="text"
        placeholder="Royalty receiver address"
        value={royaltyReceiver}
        onChange={(e) => setRoyaltyReceiver(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <input
        type="number"
        placeholder="Royalty fee in bips (e.g. 500 = 5%)"
        value={royaltyFee}
        onChange={(e) => setRoyaltyFee(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <input
        type="text"
        placeholder="Price in XDC"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <button onClick={handleMint} style={{ width: '100%', padding: 10 }}>
        Mint NFT
      </button>
      <p style={{ marginTop: 20 }}>{status}</p>
      {tokenId && <p>Minted Token ID: {tokenId}</p>}
    </div>
  );
};

export default CreateSingle;

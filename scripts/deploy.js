// scripts/deploy.js
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // === Deploy XRC721 (Single NFT contract with price + royalty support) ===
  const XRC721 = await hre.ethers.getContractFactory("XRC721");
  const xrc721 = await XRC721.deploy("MyCollection", "MYNFT");
  await xrc721.deployed();
  console.log("✅ XRC721 deployed to:", xrc721.address);

  // === Deploy XRC1155 (Multiple NFTs) ===
  const XRC1155 = await hre.ethers.getContractFactory("XRC1155");
  const baseUri = "https://your-server.com/metadata/{id}.json";
  const xrc1155 = await XRC1155.deploy(baseUri, "My1155", "MFT");
  await xrc1155.deployed();
  console.log("✅ XRC1155 deployed to:", xrc1155.address);

  // === Deploy Stakerv2Upgradeable (Staking logic) ===
  const Staker = await hre.ethers.getContractFactory("Stakerv2Upgradeable");
  const staker = await Staker.deploy("Staker", "STK");
  await staker.deployed();
  console.log("✅ Stakerv2 deployed to:", staker.address);

  // === Deploy MasterChef (Farming rewards) ===
  const MasterChef = await hre.ethers.getContractFactory("MasterChef");
  const master = await MasterChef.deploy();
  await master.deployed();
  console.log("✅ MasterChef deployed to:", master.address);

  // === Deploy XDCFactory (Factory for pairing NFTs/tokens) ===
  const XDCFactory = await hre.ethers.getContractFactory("XDCFactory");
  const factory = await XDCFactory.deploy(deployer.address);
  await factory.deployed();
  console.log("✅ XDCFactory deployed to:", factory.address);

  // === Deploy XDCRouter (Handles routing) ===
  const XDCRouter = await hre.ethers.getContractFactory("XDCRouter");
  const router = await XDCRouter.deploy(factory.address, hre.ethers.constants.AddressZero);
  await router.deployed();
  console.log("✅ XDCRouter deployed to:", router.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

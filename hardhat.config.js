require("@nomiclabs/hardhat-ethers");
require("dotenv").config();

module.exports = {
  solidity: {
    compilers: [
      { version: "0.5.16" },   // for Factory.sol
      { version: "0.6.6"  },   // for Router.sol
      { version: "0.6.12" },   // for Masterchef.sol & Stakerv2.sol
      { version: "0.8.30" }    // for XRC721.sol & XRC1155.sol
    ]
  },
  networks: {
    localhost: {},
    apothem: {
      url: "https://rpc.apothem.network",
      accounts: [ "0779c4e9c8d9c5cbe3150dde31bdbce4df55f2fced9e484421f46110449587c9" ] // ⚠️ Don't share this
    }
  }
};


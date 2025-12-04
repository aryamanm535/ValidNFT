let key = {};
let EnvName = process.env.REACT_APP_ENV || 'local'; // Set 'local' as default for dev
let IPFS_IMG = "https://ipfs.infura.io/ipfs";
let decimalValues = 1000000000000000000;

let toasterOption = {
  position: "top-right",
  autoClose: 2000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
};

// Declare all vars here to avoid redeclaration in each block
let exchangeAddress = "";
let adminaddress = "";
let trade = "".toLowerCase();
let API_URL = "";
let IMAGE_URL = "";
let PORT = 0;
let Back_Url = "";
let Front_URL = "";
let BNBProvider = "";
let singleContract = "";
let multipleContract = "";
let networkVersion = "";

// ENV CONFIGURATION
switch (EnvName) {
  case "testlive":
    API_URL = "https://admin.xdcnft.com";
    IMAGE_URL = 'https://admin.xdcnft.com/images/user';
    PORT = 2053;
    Back_Url = API_URL;
    Front_URL = "https://app.xdcnft.com/XDCNFT";
    BNBProvider = "https://rpc.apothem.network";
    singleContract = "0xC5acF77c1f2bdBbAa75a6331A351BEE006543616".toLowerCase();
    multipleContract = "0x89A8CcE3F9a84Ac434A6d5a8D92aCA45b8c3729b".toLowerCase();
    networkVersion = "51";
    break;

  case "production":
    API_URL = "https://admin.xdcnft.com";
    IMAGE_URL = 'https://admin.xdcnft.com/images/user';
    PORT = 2053;
    Back_Url = API_URL;
    Front_URL = "https://app.xdcnft.com/tfncdx";
    BNBProvider = "https://erpc.xinfin.network/";
    singleContract = "0x2385bD067826f0Ac6aD4727cd07D22b84E7aF7E8".toLowerCase();
    multipleContract = "0x89A8CcE3F9a84Ac434A6d5a8D92aCA45b8c3729b".toLowerCase();
    networkVersion = "50";
    break;

  case "demo":
    API_URL = 'http://54.242.155.153:2053';
    IMAGE_URL = 'http://54.242.155.153:2053/images/user';
    PORT = 2053;
    Back_Url = API_URL;
    Front_URL = "http://54.242.155.153/ADMIN";
    BNBProvider = "https://erpc.xinfin.network/";
    singleContract = "0x2385bD067826f0Ac6aD4727cd07D22b84E7aF7E8".toLowerCase();
    multipleContract = "0x89A8CcE3F9a84Ac434A6d5a8D92aCA45b8c3729b".toLowerCase();
    networkVersion = "50";
    break;

  case "local":
  default:
    API_URL = 'http://localhost:5001';
    IMAGE_URL = 'http://localhost:5001/images/user';
    PORT = 5001;
    Back_Url = API_URL;
    Front_URL = "http://localhost:3001/XDCNFT";
    BNBProvider = "https://erpc.xinfin.network/";
    singleContract = "0xC5acF77c1f2bdBbAa75a6331A351BEE006543616".toLowerCase();
    multipleContract = "0x89A8CcE3F9a84Ac434A6d5a8D92aCA45b8c3729b".toLowerCase();
    networkVersion = "51";
    break;
}

// FINAL EXPORT OBJECT
key = {
  secretOrKey: "",
  Recaptchakey: "",
  API: `${API_URL}/v1`,
  IMAGE_URL: IMAGE_URL,
  exchangeAddress: exchangeAddress,
  toasterOption: toasterOption,
  IPFS_IMG: IPFS_IMG,
  networkVersion: networkVersion,
  adminaddress: adminaddress,
  decimalValues: decimalValues,
  Back_Url: Back_Url,
  singleContract: singleContract,
  multipleContract: multipleContract,
  BNBProvider: BNBProvider,
  Front_URL: Front_URL,
  trade: trade,
};

export default key;

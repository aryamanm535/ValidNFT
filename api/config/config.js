import dotenv from 'dotenv';
import path from 'path';
// load from single api/.env regardless of NODE_ENV
dotenv.config({ path: path.resolve(__dirname, '../.env') });

var EnvName             =    process.env.NODE_ENV;
console.log('EnvName : api : ', EnvName);

var key = {
    limitMax: 1000,
    limitPage: 10,
    errorOccured: 'Error occured, Please try again.'
}
let currencySymbol      =   'BNB';
let tokenSymbol         =   'WBNB';

key.port                =   process.env.port;
key.mongoURI            =   process.env.mongoURI;
key.secretOrKey         =   process.env.secretOrKey;
key.ipfskey             =   process.env.ipfskey;
key.ipfspass            =   process.env.ipfspass;
key.siteUrl             =   process.env.siteUrl
key.currencySymbol      =   currencySymbol;
key.tokenSymbol         =   tokenSymbol;
// key.MoralisserverUrl    =   process.env.MoralisserverUrl;
// key.MoralisappId        =   process.env.MoralisappId
// key.MoralisChain        =   process.env.MoralisChain
// var tokenAddress        =    ["0x02953B010A2C203C25e11552B95F6e1efC28832C".toLowerCase(),
//                                 "0xEd4A4Dab84272CE45C6790C49F653C1ca721bbf1".toLowerCase(),
//                                 "0x245fB436cc3eb66762A551139713b63ee068d8E1".toLowerCase(),
//                                 "0x1938f408543A19EF6d6d60C3b8A806eBD4E69236".toLowerCase(),
//                                 "0xdb9faaf1d12d26fccb178a778f47c0406deec06d".toLowerCase(),
//                                 "0xc2dde9d465e044661f865b0bcbddd11353fef0eb".toLowerCase(),
//                                 "0x8D43916d784759B46255c0F47e3b67E1c8375e40".toLowerCase(),//live
//                                 "0x1419c94D6560B81F16486A4c57C7c66f1253Cf20".toLowerCase(),//live
//                                 "0x008505ac19add467B1a6177A27D8D383A078dA26".toLowerCase(),//live
//                                 "0x1938f408543A19EF6d6d60C3b8A806eBD4E69236".toLowerCase()//live,
                              
//                              ]
// key.tokenAddress=tokenAddress;
console.log('EnvName : db : ', key.mongoURI,key.ipfskey,key.ipfspass,key.MoralisChain);
var keyEnvBased         =   {};

if (EnvName === 'local') {
    keyEnvBased = {
        emailGateway: {
            fromMail: "nimalprasadmaticz@gmail.com",
            nodemailer: {
                host: "smtp-relay.sendinblue.com",
                port: "587",
                secure: false, 
                auth: {
                  user: "nimalprasadmaticz@gmail.com",
                  pass: "skPdRXQ9CwUbA8Yj",
                },
            }
        }
    };
} else if (EnvName === 'demo') {
    keyEnvBased = {
        emailGateway: {
            fromMail: "marketplace@xdcnft.com",
            nodemailer: {
                host: "smtp.zoho.eu",
                port: 465,
                secure: true,
                auth: {
                    user:'marketplace@xdcnft.com',
                    pass:'XDC2022!?',
                },
            }
        }
    };
}
else if (EnvName === 'production') {
    keyEnvBased = {
        emailGateway: {
            fromMail: "marketplace@xdcnft.com",
            nodemailer: {
                host: "smtp.zoho.eu",
                port: 465,
                secure: true,
                auth: {
                    user:'marketplace@xdcnft.com',
                    pass:'XDC2022!?',
                },
            }
        }
    };
}
key             =    {...key, ...keyEnvBased};

export default key;

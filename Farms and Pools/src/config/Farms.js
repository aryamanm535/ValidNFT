export const  sleep = (ms) => 
{
    new Promise(resolve => setTimeout(resolve, ms))
}

export const FARMS = [{
    pid: 0,
    lpAddress: "0x13ad9563DEAB9Eb40b577B912c31C09c8002778C",
    lpSymbol: "BLKZ-xUSDT LP",
    tokenSymbol: "BLKZ",
    tokenAddress: "0x4826634fe187ed3ffb64d77c5c1a67ba49cc03de",
    quoteTokenSymbol: "xUSDT",
    quoteTokenAddress: "0xd4b5f10d61916bd6e0860144a91ac658de8a1437",
    isTokenOnly: false,
    rewardToken: "0x4826634fe187ed3ffb64d77c5c1a67ba49cc03de"
},
{
    pid: 1,
    lpAddress: "0x8563bFf7e7b63c0dfb837bA8c09D3B2e3984E8D2",
    lpSymbol: "XDC-xUSDT LP",
    tokenSymbol: "XDC",
    tokenAddress: "0x951857744785E80e2De051c32EE7b25f9c458C42",
    quoteTokenSymbol: "xUSDT",
    quoteTokenAddress: "0xd4b5f10d61916bd6e0860144a91ac658de8a1437",
    isTokenOnly: false,
    rewardToken: "0x951857744785E80e2De051c32EE7b25f9c458C42"
},
{
    pid: 2,
    lpAddress: "0x8563bFf7e7b63c0dfb837bA8c09D3B2e3984E8D2", // native - usd
    lpSymbol: "WXDC",
    tokenSymbol: "WXDC",
    tokenAddress: "0x951857744785E80e2De051c32EE7b25f9c458C42",
    quoteTokenSymbol: "xUSDT",
    quoteTokenAddress: "0xd4b5f10d61916bd6e0860144a91ac658de8a1437",
    isTokenOnly: true,
    rewardToken: "0x951857744785E80e2De051c32EE7b25f9c458C42"
},
{
    pid: 3,
    lpAddress: "0x13ad9563DEAB9Eb40b577B912c31C09c8002778C", // native - usd
    lpSymbol: "BLKZ",
    tokenSymbol: "BLKZ",
    tokenAddress: "0x4826634fe187ed3ffb64d77c5c1a67ba49cc03de",
    quoteTokenSymbol: "xUSDT",
    quoteTokenAddress: "0xd4b5f10d61916bd6e0860144a91ac658de8a1437",
    isTokenOnly: true,
    rewardToken: "0x4826634fe187ed3ffb64d77c5c1a67ba49cc03de"
},
// ,
// {
//     pid: 3,
//     lpAddress: "",
//     lpSymbol: "WXDC",
//     tokenSymbol: "WXDC",
//     tokenAddress: "",
//     quoteTokenSymbol: "",
//     quoteTokenAddress: "",
//     isTokenOnly: true
// }
]
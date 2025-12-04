import { Interface } from '@ethersproject/abi'
import BigNumber from 'bignumber.js'
import {FARMS} from "../config/Farms" 
import { getMasterChefAddress, GetMultiCall, getMulticallAddress, getNativeToken, UseERC20, UseMasterChef, UseUserBalance } from './UseContract';
import { MULTICALL_ABI } from '../config/Multicall'
import { ERC20_ABI } from '../config/erc20';
import { MASTERCHEF_ABI } from '../config/Masterchef';
import { UseWeb3, useWeb3 } from './useWeb3';
import { getAccount } from './useAccount';
import { BLOCKS_PER_YEAR, BURN, INTERVAL } from '../config/env';

const ZERO = new BigNumber(0)

export const getFarmstats = async()=>{
    const farms = await getFarmsInfo();
    let value = new BigNumber(0);
    for (let i = 0; i < farms.length; i++) {
        value = value.plus(farms[i].earnings)
    }
    const balance = await UseUserBalance(getNativeToken(),getAccount());
    return {
        harvest : value,
        balance: balance
    }
}

export const totalValueLocked = async()=>{
    const farms = await getFarmsInfo();
    const nativePrice = await getNativePriceUSD();
    const xdcPrice = await getXDCPriceUSD();
    console.log("Natve : ",nativePrice.toNumber(),"xdc : ",xdcPrice.toNumber(),farms)
    let value = new BigNumber(0);
    for (let i = 0; i < farms.length; i++) {
      const farm = farms[i]
      if (farm.lpTotalInQuoteToken) {
        let val;
        if (farm.quoteTokenSymbol === "XDC" || farm.quoteTokenSymbol === "WXDC") {
          val = (xdcPrice.times(farm.lpTotalInQuoteToken));
        }else if (farm.quoteTokenSymbol === "BKLZ") {

          val = (nativePrice.times(farm.lpTotalInQuoteToken));
        }else{
          val = (farm.lpTotalInQuoteToken);
        }
        value = value.plus(val);
        console.log("TVL : ",value.toNumber())
      }
    }
   
    return value;

}

export const getFarmsInfo = async()=>  {
  if((localStorage.getItem("Farms")) && parseInt(localStorage.getItem("lastUpdatedFarms") || "0")+ INTERVAL > Date.now()){
    return JSON.parse(localStorage.getItem("Farms"));
  }
  const nativePrice = await getNativePriceUSD();
  const xdcPrice = await getXDCPriceUSD();
   await FARMS.map(async(farm,i)=>{
        const farmData = await getFarmsTokensInfo(farm,nativePrice,xdcPrice);
        FARMS[i] = farmData;
    }); 
    if(Object.keys(FARMS[0]).length > 9)
    localStorage.setItem("Farms",JSON.stringify(FARMS));
           

    localStorage.setItem("lastUpdatedFarms",(Date.now()).toString())
    console.log(" localstorage setted total Farms : ",FARMS)
    return FARMS;

}

export const getFarmsTokensInfo = async(farmConfig,nativePrice,xdcPrice)=>{

    const lpAdress = farmConfig.lpAddress;
    const calls = [
        // Balance of token in the LP contract
        {
          address: farmConfig.tokenAddress,
          name: 'balanceOf',
          params: [lpAdress],
        },
        // Balance of quote token on LP contract
        {
          address: farmConfig.quoteTokenAddress,
          name: 'balanceOf',
          params: [lpAdress],
        },
        // Balance of LP tokens in the master chef contract
        {
          address: farmConfig.isTokenOnly ? farmConfig.tokenAddress : lpAdress,
          name: 'balanceOf',
          params: [getMasterChefAddress()],
        },
        // Total supply of LP tokens
        {
          address: lpAdress,
          name: 'totalSupply',
        },
        // Token decimals
        {
          address: farmConfig.tokenAddress,
          name: 'decimals',
        },
        // Quote token decimals
        {
          address: farmConfig.quoteTokenAddress,
          name: 'decimals',
        },
          // Reward token decimals
        {
            address: farmConfig.rewardToken,
            name: 'decimals',
        },
          // Reward token symbol
          {
            address: farmConfig.rewardToken,
            name: 'symbol',
        },
      ]

      const [
        tokenBalanceLP,
        quoteTokenBlanceLP,
        lpTokenBalanceMC,
        lpTotalSupply,
        tokenDecimals,
        quoteTokenDecimals,
        rewardTokenDecimals,
        rewardTokenSymbol
      ] = await multicall(ERC20_ABI, calls)

  let tokenAmount;
  let lpTotalInQuoteToken;
  let tokenPriceVsQuote;
  
  if(farmConfig.isTokenOnly){
    tokenAmount = new BigNumber(lpTokenBalanceMC).div(new BigNumber(10).pow(tokenDecimals));
    if(farmConfig.tokenSymbol === "USDT" && farmConfig.quoteTokenSymbol === "USDT"){
      tokenPriceVsQuote = new BigNumber(1);
    }else{
      tokenPriceVsQuote =  new BigNumber(quoteTokenBlanceLP)
      .div(new BigNumber(10).pow(quoteTokenDecimals)).div(new BigNumber(tokenBalanceLP).div(new BigNumber(10).pow(tokenDecimals)));
      console.log("tokenPriceVsQuote : ",quoteTokenBlanceLP.toString(),tokenBalanceLP.toString())
    }
    lpTotalInQuoteToken = tokenAmount.times(tokenPriceVsQuote);
  }else{
    // Ratio in % a LP tokens that are in staking, vs the total number in circulation
    const lpTokenRatio = new BigNumber(lpTokenBalanceMC).div(new BigNumber(lpTotalSupply))

    // Total value in staking in quote token value
    lpTotalInQuoteToken = new BigNumber(quoteTokenBlanceLP)
      .div(new BigNumber(10).pow(quoteTokenDecimals))
      .times(new BigNumber(2))
      .times(lpTokenRatio)
     // Amount of token in the LP that are considered staking (i.e amount of token * lp ratio)
    tokenAmount = new BigNumber(tokenBalanceLP).div(new BigNumber(10).pow(tokenDecimals)).times(lpTokenRatio)
    const quoteTokenAmount = new BigNumber(quoteTokenBlanceLP)
      .div(new BigNumber(10).pow(quoteTokenDecimals))
      .times(lpTokenRatio)

    if(tokenAmount.comparedTo(0) > 0){
      tokenPriceVsQuote = quoteTokenAmount.div(tokenAmount);
    }else{
      tokenPriceVsQuote =  new BigNumber(quoteTokenBlanceLP)
      .div(new BigNumber(10).pow(quoteTokenDecimals)).div(new BigNumber(tokenBalanceLP).div(new BigNumber(10).pow(tokenDecimals)));
    }
  //  console.log("tokenPriceVsQuote : ",quoteTokenBlanceLP.toString(),tokenBalanceLP.toString())
  }

  const [info, totalAllocPoint] = await multicall(MASTERCHEF_ABI, [
    {
      address: getMasterChefAddress(),
      name: 'poolInfo',
      params: [farmConfig.pid],
    },
    {
      address: getMasterChefAddress(),
      name: 'totalAllocPoint',
    }
  ])

  const eggPerBlock = info.emissionPerBlock.toString();
  const poolLimit = info.poolLimit.toString();
  const depositedPool = info.depositedAmount.toString();
  let poolBalance = new BigNumber(depositedPool).div(new BigNumber(poolLimit));
  const eligibleStake = new BigNumber(poolLimit).minus(new BigNumber(depositedPool));
  poolBalance = poolBalance.times(100).toFixed(2);
  if(eligibleStake <= 0){
    poolBalance = "100";
  }
  let isLimit = false;
  if(parseInt(poolLimit) > 0){
    isLimit = true;
  }

  const earnings = getAccount() ?  await getUserFarmBalances(farmConfig,getAccount()) : 0;
  const allocPoint = new BigNumber(info.allocPoint._hex)
  const poolWeight = allocPoint.div(new BigNumber(totalAllocPoint))

  const cakeRewardPerBlock = new BigNumber(eggPerBlock || 1).times(new BigNumber(poolWeight)).div(new BigNumber(10).pow(18))
  const cakeRewardPerYear = cakeRewardPerBlock.times(BLOCKS_PER_YEAR)

  let apy = new BigNumber(nativePrice).times(cakeRewardPerYear);

  let totalValue = new BigNumber(lpTotalInQuoteToken || 0);
  
  if (farmConfig.quoteTokenSymbol === "XDC") {
    totalValue = totalValue.times(xdcPrice);
  }

  if(totalValue.comparedTo(0) > 0){
    apy = apy.div(totalValue);
  }

  if(info.isFixed){
    apy = UseRoundValue(eggPerBlock,18);
    apy = apy.times(365)
  }

  return {
    ...farmConfig,
    tokenAmount: tokenAmount.toJSON(),
    lpTotalInQuoteToken: lpTotalInQuoteToken.toJSON(),
    tokenPriceVsQuote: tokenPriceVsQuote.toJSON(),
    poolWeight: poolWeight.toNumber(),
    multiplier: `${allocPoint.div(100).toString()}X`,
    depositFeeBP: info.depositFeeBP,
    eggPerBlock: new BigNumber(eggPerBlock).toNumber(),
    earnings: earnings,
    apy: apy,
    isFixed: info.isFixed,
    intervalPeriod: info.intervalBlock.toString(),
    poolLimit: poolBalance,
    rewardTokenDecimals: rewardTokenDecimals, 
    rewardTokenSymbol: rewardTokenSymbol,
    eligibleStake: eligibleStake,
    isLimit: isLimit
  }


}


export const multicall = async (abi, calls) => {
    
    const multi = await GetMultiCall();
    const itf = new Interface(abi)
 
    const calldata = calls.map((call) => [call.address.toLowerCase(), itf.encodeFunctionData(call.name, call.params)])
    const { returnData } = await multi.methods.aggregate(calldata).call()
    const res = returnData.map((call, i) => itf.decodeFunctionResult(calls[i].name, call))
  
    return res
  }


  export const getNativePriceUSD = async()=>{
    const PID = 0; // NATIVE - STABLE USD
    const farm = await getFarmsTokensInfo(FARMS[PID]);
    return farm.tokenPriceVsQuote ? new BigNumber(farm.tokenPriceVsQuote) : ZERO
  }


  export const getXDCPriceUSD = async()=>{
      const PID = 1; // XDC - STABLE USD
      const farm = await getFarmsTokensInfo(FARMS[PID]);
      return farm.tokenPriceVsQuote ? new BigNumber(farm.tokenPriceVsQuote) : ZERO
  }

export const getUserFarmBalances = async (farmConfig,account) => {
   const master = await UseMasterChef();
   const pending = await master.methods.pendingReward(farmConfig.pid,account).call();
   const user = await master.methods.userInfo(farmConfig.pid,account).call();
   return new BigNumber(pending);
}

export const UseTotalSupply = async(VALUE)=>{
    const erc20 = await UseERC20(VALUE);
    const total = await erc20.methods.totalSupply().call();
    const decimals = await erc20.methods.decimals().call();
    return UseRoundValue(total,decimals);

}

export const UseBurnedBalance = async()=>{
    const value = await UseUserBalance(getNativeToken(),BURN);
    return UseRoundValue(value,18);
}

export const UseRoundValue = (VALUE,DECIMALS)=>{
    return VALUE > 0 ? new BigNumber(VALUE).div(new BigNumber(10).pow(DECIMALS)) : new BigNumber(0);
    
}

export const getPerInterval = (VALUE) => {
//   if( parseInt(VALUE/31560000) > 0 ){
//     return "YEAR";
// }else if( parseInt(VALUE/2628000) > 0 ){
//     return "MONTH";
// }else if( parseInt(VALUE/86400) > 0 ){
//         return "DAY";
//     }else if(parseInt(VALUE/3600) > 0){
//       return "HOUR";
//     }else if(parseInt(VALUE/60) > 0){
//       return "MINUTE";
//     }else{
//       return "SECONDS";
//     }
return "YEAR";
}
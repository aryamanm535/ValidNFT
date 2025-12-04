import { MASTERCHEF_ABI } from "../config/Masterchef";
import { ERC20_ABI } from "../config/erc20";
import { MULTICALL_ABI } from "../config/Multicall"
import { GetChainIndex, useWeb3 } from "./useWeb3"
import { CHAINS } from "../config/env";


export const UseMasterChef = async()=>{
    const web3 = await useWeb3();
    const contract = new web3.eth.Contract(MASTERCHEF_ABI, getMasterChefAddress());
    // console.log("contract",contract);
    return contract;
}

export const UseERC20 = async (VALUE) => {
    const web3 = await useWeb3();
    const Tokencontract = new web3.eth.Contract(ERC20_ABI, VALUE);
    return Tokencontract;
}

export const UseUserBalance = async(TOKEN,account)=>{
    const erc20 = await UseERC20(TOKEN);
    const balance = await erc20.methods.balanceOf(account).call();
    return balance;
}

export const getStakedBalance = async(account)=>{
    const stake = await UseMasterChef();
    
}

export const getNativeToken =()=>{
    const index = GetChainIndex();
    return CHAINS[index].NATIVE;
}

export const getMulticallAddress = ()=>{
    const index = GetChainIndex();
    return CHAINS[index].MULTICALL;
}

export const getWXDCAddress = ()=>{
    const index = GetChainIndex();
    return CHAINS[index].WXDC;
}

export const getMasterChefAddress = ()=>{
    const index = GetChainIndex();
    return CHAINS[index].MASTERCHEF;
}

export const GetMultiCall = async()=>{
    const web3 = await useWeb3();
    const contract = new web3.eth.Contract(MULTICALL_ABI, getMulticallAddress());
    return contract;
}



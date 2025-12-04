import { SWAP } from "../config/env";
import { getMasterChefAddress, getWXDCAddress, UseERC20, UseMasterChef } from "./UseContract"
import { useWeb3 } from "./useWeb3";
import BigNumber from 'bignumber.js'
import toast, { Toaster } from 'react-hot-toast';
import { UseRoundValue } from "./UseFarms";


export const UserDeposits = async(pid,account)=>{
    const stake = await UseMasterChef();
    const info = await stake.methods.userInfo(pid,account).call();
    return info;
}

export const IsValidAddress = async(ADDRESS) =>{
    const web3 = await useWeb3();
    const value = await web3.utils.isAddress(ADDRESS);
    return value;
}

export const DepositFunds = async (amount,account,isMax,pid)=>{
    const staker = await UseMasterChef();
    const amt = isMax ? amount : toFixedNumber(amount * 10 ** 18);
    const valid = await IsValidAddress(account);
    console.log("Deposit params : ",pid,amt.toString(),account,isMax,valid);
    const data = await staker.methods.deposit(pid.toString(),amt.toString()).send({ from: account.toString() });

    // await toast.promise(data, {
    //     loading: 'Depositing ...',
    //     success: 'Deposited Successfully',
    //     error: 'Error ! When Depositing',
    // }, {
    //     style: {
    //     minWidth: '300px',
    //     minHeight: '55px'
    //     }
    // });
   
}

export const UseUserAllownace = async(account,token) =>{
    const contract = await UseERC20(token);
    const allowance = await contract.methods.allowance(account,getMasterChefAddress()).call();
    return allowance;
}

export const Withdrawl = async(amount,account,isMax,pid)=>{
    const staker = await UseMasterChef();
    const amt = isMax ? amount : toFixedNumber(amount * 10 ** 18);
    const info = await staker.methods.poolInfo(pid).call();
    console.log("Withdraw  :",info.emergencyWithdrawnable)
    if(info.emergencyWithdrawnable){
          const data =  await staker.methods.emergencyWithdraw(pid).send({ from: account });
    }else{
        const data =  await staker.methods.withdraw(pid,amt.toString()).send({ from: account });
 
    }
   
    // await toast.promise(data, {
    //     loading: 'Withdrawing ...',
    //     success: 'Withdrawn Successfully',
    //     error: 'Error ! When Withdrawing',
    // }, {
    //     style: {
    //     minWidth: '300px',
    //     minHeight: '55px'
    //     }
    // });
   
}

export const Claim = async (account,pid)=>{
    const staker = await UseMasterChef();  
   // const data = await staker.methods.deposit(pid,0).send({ from: account });
   const data = await staker.methods.claim(pid).send({ from: account });
    // await toast.promise(data, {
    //     loading: 'Claiming ...',
    //     success: 'Claimed Successfully',
    //     error: 'Error ! When Claiming',
    // }, {
    //     style: {
    //     minWidth: '300px',
    //     minHeight: '55px'
    //     }
    // });
}


export const approveContract = async(token, account,CONTRACT_ADDRESS)=>{
    const contract = await UseERC20(token);
    await contract.methods.approve(CONTRACT_ADDRESS,"115792089237316195423570985008687907853269984665640564039457584007913129639935").send({ from: account})
}

export const toFixedNumber = (x)=> {
    if (Math.abs(x) < 1.0) {
        var e = parseInt(x.toString().split('e-')[1]);
        if (e) {
            x *= Math.pow(10, e - 1);
            x = '0.' + (new Array(e)).join('0') + x.toString().substring(2);
        }
    } else {
        var e = parseInt(x.toString().split('+')[1]);
        if (e > 20) {
            e -= 20;
            x /= Math.pow(10, e);
            x += (new Array(e + 1)).join('0');
        }
    }
    return x;
}

export const isWXDC = (token)=>{
    return token == getWXDCAddress();
}

export const isEligible = (amount,Limit)=>{
    console.log("isEligible : ",Limit,amount)
    if(!(new BigNumber(amount).times(new BigNumber(10).pow(18)).toNumber() <= new BigNumber(Limit).toNumber())){
        toast.error(`Pool Limit Reached !`,{
        style: {
        minWidth: '300px',
        minHeight: '55px'
        }
    });
    }
}


export const UseStakeURL = (isTokenOnly,tokenA,tokenB)=>{
    let isXDC = isWXDC(tokenA) || isWXDC(tokenB);
    const lpUrl = `${SWAP}/#/add/${isXDC ? "XDC" : tokenA }/${tokenB}`
    const buyUrl = `${SWAP}/#/swap?outputCurrency=${tokenA}`

    return isTokenOnly ? buyUrl : lpUrl;
}
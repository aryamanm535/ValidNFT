import React, { Component, useEffect, useMemo, useState } from 'react';
import {Modal, InputGroup, FormControl, ProgressBar} from 'react-bootstrap'

import auto from "../../images/auto.png"
import Logout from '../logoutmodal';
import Connect from '../connectmodal';
import Deposit from "./depositModal";
import Withdraw from './withdrawModal';
import BigNumber from 'bignumber.js';
import { getAccount } from '../../hooks/useAccount';
import { getNativePriceUSD, getXDCPriceUSD, UseRoundValue,getUserFarmBalances, getPerInterval } from '../../hooks/UseFarms';
import { approveContract, Claim, UserDeposits, UseUserAllownace, UseStakeURL } from '../../hooks/UseStake';
import { getMasterChefAddress, UseMasterChef, UseUserBalance } from '../../hooks/UseContract';

const PoolCards = (props) =>{
    const[show , setShow] = useState(false)
    const[deposit , setDeposit] = useState(false)
    const[withdraw , setWithdraw] = useState(false)
    const [apr,setApr] = useState("0")
    const [totalValueFormatted,settotalValueFormatted] = useState("0")
    const [bnbPrice,setBnbPrice] = useState("0");
    const [cakePrice,setCakePrice] = useState("0");
    const [staked , setStaked] = useState("0");
    const [earnings,setEarnings] = useState("0");
    const [isApproved, setisApproved] = useState(false);
    const[logout , setLogout] = useState(false)
    const [farm,setFarm] = useState({})
  
    useEffect(()=>{
        setFarm(props.farm);
        if(getAccount() && (farm?.tokenAddress || farm?.lpAddress)){
        UseUserAllownace(getAccount(),farm && farm?.isTokenOnly ? farm?.tokenAddress : farm?.lpAddress).then((data)=>{ parseInt(data) > 0 ? setisApproved(true): setisApproved(false) });
        UserDeposits(farm?.pid,getAccount()).then((data)=> setStaked(UseRoundValue(data.amount,18)))
        getUserFarmBalances({ pid: farm?.pid },getAccount()).then((data)=>  setEarnings(data));
        }
      
    },[farm,isApproved,staked])

    const refresh = async()=>{
        if(getAccount() && (farm?.tokenAddress || farm?.lpAddress)){
            UseUserAllownace(getAccount(),farm && farm?.isTokenOnly ? farm?.tokenAddress : farm?.lpAddress).then((data)=>{ parseInt(data) > 0 ? setisApproved(true): setisApproved(false) });
            UserDeposits(farm?.pid,getAccount()).then((data)=> setStaked(UseRoundValue(data.amount,18)))
            getUserFarmBalances({ pid: farm?.pid },getAccount()).then((data)=>  setEarnings(data));
            }
    }

    const enable = async()=>{
       await approveContract(farm && farm?.isTokenOnly ? farm?.tokenAddress : farm?.lpAddress,getAccount(),getMasterChefAddress());
       UseUserAllownace(getAccount(),farm && farm?.isTokenOnly ? farm?.tokenAddress : farm?.lpAddress).then((data)=> parseInt(data) > 0 ? setisApproved(true): setisApproved(false));
    }

    const claim = async()=>{
        await Claim(getAccount(),farm?.pid);
        const earning = await getUserFarmBalances({ pid: farm?.pid },getAccount());
        console.log("Earning updated : ",earning)
        setEarnings(UseRoundValue(earning,18).toNumber().toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }));
    }

    return(
        <div className='gradcard farmstat text-start statcard tokencard glowbox'>
          {logout && <Connect onDismiss={() => setLogout(false)}/>}
           <div className='shadowbox'></div>
           <div className='parent_pos'>
            <div className='d-flex justify-content-between tokenimg'>
            {farm && farm?.isTokenOnly && farm && farm?.isTokenOnly ?
                <img src={`${process.env.PUBLIC_URL}/farms/${(farm?.tokenSymbol)}.png`} />
:
                <img src={`${process.env.PUBLIC_URL}/farms/${(farm?.tokenSymbol)}-${farm?.quoteTokenSymbol}.png`} /> }
                <div className='rightcont'>
                    {farm && farm?.isTokenOnly && farm && farm?.isTokenOnly ? farm && farm?.tokenSymbol : farm && farm?.lpSymbol}<br/>
                    <span>{farm && farm?.multiplier}</span>
                </div>  
            </div>
            <div className='my-3'>
                <div className='d-flex justify-content-between'>
                    <p className='themeclr'>
                    { !(farm && farm?.isFixed) ?  "APR" : `Returns per ${getPerInterval(parseInt(farm?.intervalPeriod))} ` }</p>
                    <p className='text-light'>
                    <button className='transbtn'>
                        <svg viewBox="0 0 25 24" color="text" width="20px" xmlns="http://www.w3.org/2000/svg" class="sc-bdfBwQ kuhUGU"><path d="M19.2 3H5.19995C4.09995 3 3.19995 3.9 3.19995 5V19C3.19995 20.1 4.09995 21 5.19995 21H19.2C20.3 21 21.2 20.1 21.2 19V5C21.2 3.9 20.3 3 19.2 3ZM19.2 19H5.19995V5H19.2V19Z" fill="#1FC7D4"></path><path d="M11.45 7.72021H6.44995V9.22022H11.45V7.72021Z" fill="#1FC7D4"></path><path d="M18.2 15.75H13.2V17.25H18.2V15.75Z" fill="#1FC7D4"></path><path d="M18.2 13.25H13.2V14.75H18.2V13.25Z" fill="#1FC7D4"></path><path d="M8.19995 18H9.69995V16H11.7V14.5H9.69995V12.5H8.19995V14.5H6.19995V16H8.19995V18Z" fill="#1FC7D4"></path><path d="M14.29 10.95L15.7 9.54L17.11 10.95L18.17 9.89L16.76 8.47L18.17 7.06L17.11 6L15.7 7.41L14.29 6L13.23 7.06L14.64 8.47L13.23 9.89L14.29 10.95Z" fill="#1FC7D4"></path></svg>
                    </button>
                        {farm && farm?.apy && farm && farm?.apy && farm?.isFixed ?  new BigNumber((farm?.apy)).toFixed(2) : ( new BigNumber(farm?.apy).times(new BigNumber(100)).toNumber().toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }))}%</p>
                </div>
                <div className='d-flex justify-content-between'>
                    <p className='themeclr'>Earn</p>
                    <p className='text-light'>{farm && farm?.rewardTokenSymbol}</p>
                </div>
                <div className='d-flex justify-content-between'>
                    <p className='themeclr'>Deposit Fee</p>
                    <p className='text-light'>{farm && farm?.depositFeeBP/100}%</p>
                </div>
                <div className='d-flex justify-content-between'>
                    <p className='themeclr'>Pool Size (Filled)</p>
                    <p className='text-light'>{farm && farm?.poolLimit}% </p>
                </div>

            {/* <ProgressBar now={60} className="my-2"/> */}


            </div>
            
            <p className='darkhead'>{farm && farm?.rewardTokenSymbol} Earning</p>
            <div className='d-flex justify-content-between  align-items-center mb-2'>
                { earnings == "0" ?
                <p className='themeclr'>{farm && farm?.earnings && UseRoundValue(farm?.earnings,farm?.rewardTokenDecimals).toNumber().toLocaleString(undefined, {
                    minimumFractionDigits: 5,
                    maximumFractionDigits: 5,
                  })}</p> : <p className='themeclr'>{earnings && UseRoundValue(earnings,farm?.rewardTokenDecimals).toNumber().toLocaleString(undefined, {
                    minimumFractionDigits: 5,
                    maximumFractionDigits: 5,
                  })}</p>}
                {farm && earnings && parseInt(earnings) > 0 ?
                 <button onClick={claim} className='harvbtn'>Harvest</button>:
                <button className='disabled harvbtn'>Harvest</button>
                }
            </div>
           
            <p className='darkhead'> {farm && farm?.isTokenOnly && farm && farm?.isTokenOnly ? farm && farm?.tokenSymbol : farm && farm?.lpSymbol} Staked</p>
            {!getAccount() ? 
            <button className='darklightbtn w-full' onClick={() => setLogout(true)}>Unlock Wallet</button>
                :
             ( getAccount() && !isApproved ? 
             
                <button className='darklightbtn w-full' onClick={enable}>Enable Contract</button> :
             <div className='d-flex justify-content-between align-items-center mt-3 '>
                 <span className='lighttodark'>{new BigNumber(staked).toFixed(6)}</span>
                 <div className=''>
                    <button className='darklightbtn boxed me-2' onClick={() => setDeposit(true)}>+</button>
                    <button className='lightdarkbtn boxed' onClick={() => setWithdraw(true)}>-</button>
                </div>
             </div>)
            }
             <hr />
                <div className='text-center'>
                    <button className='transbtn' onClick={() => setShow(!show)}>
                        {show ? "Hide" : "Details"}
                    </button>
                </div>
                
                <div className={show ? "showhide mt-3 d-block" :  "showhide mt-3 d-none" }>
                <div className='d-flex justify-content-between'>
                <p className='themeclr'>Stake</p>
                <a href={UseStakeURL(farm?.isTokenOnly,farm?.tokenAddress,farm?.quoteTokenAddress)} target="_blank"  className='text-light'> {farm && farm?.isTokenOnly && farm && farm?.isTokenOnly ? farm && farm?.tokenSymbol : farm && farm?.lpSymbol}</a>
            </div>
            <div className='d-flex justify-content-between'>
                <p className='themeclr'>Total Liquidity</p>
                <p className='text-light'>${totalValueFormatted}</p>
            </div>
            <a href={`https://explorer.xinfin.network/tokens/xdc${farm?.isTokenOnly ? (farm?.tokenAddress)?.substring(2) : (farm?.lpAddress)?.substring(2) }`} target="_blank" className='transbtn'>View on XDC Explorer</a>
            </div>
                </div>


          
  


            {deposit && <Deposit pid={farm && farm?.pid } eligible={farm && farm?.eligibleStake} tokenAddress={farm && farm?.isTokenOnly ? farm?.tokenAddress : farm?.lpAddress} symbol={farm?.lpSymbol} onDismiss={()=>setDeposit(false)} onPost={()=> refresh()} />}
            {withdraw && <Withdraw pid={farm && farm?.pid } tokenAddress={farm && farm?.isTokenOnly ? farm?.tokenAddress : farm?.lpAddress} symbol={farm?.lpSymbol} onDismiss={()=>setWithdraw(false)} onPost={()=> refresh()} />}
            
           
        </div>
    )
}

export default PoolCards
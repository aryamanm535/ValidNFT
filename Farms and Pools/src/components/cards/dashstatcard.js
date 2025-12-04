import BigNumber from 'bignumber.js';
import React, { Component, useEffect, useState } from 'react';
import { FARMS } from '../../config/Farms';
import { getAccount } from '../../hooks/useAccount';
import { getFarmstats, getUserFarmBalances } from '../../hooks/UseFarms';
import Connect from '../connectmodal'

const DashStatCard = () =>{
    const [harvest,set_harvest] = useState("~0.00")
    const [balance,set_balance] = useState("~0.00")
    const[showconnect , setShowConnect] = useState(false)
    useEffect(()=>{
    if(getAccount()){
        getFarmstats().then((data)=>{
            if(data.harvest > 0){
                const harvestT = new BigNumber(data.harvest).div(new BigNumber(10).pow(18)).toNumber().toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });
                set_harvest(harvestT);
            }
            if(data.balance > 0){
                const balanceT = new BigNumber(data.balance).div(new BigNumber(10).pow(18)).toNumber().toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  });
                set_balance(balanceT);
            }
        })
    }
    })
    return(
        <>
        {showconnect && <Connect  onDismiss={()=> setShowConnect(false)}/> } 
        <div className='gradcard farmstat text-start statcard '>
           <div className='parent_pos'>
            <h3 className='cardhead'>Farms & Staking</h3>
            <h5 className='cardsubhead mb-3'>BLKZ to Harvest</h5>
            <p className='themeclr mb-2'>Pending BLKZ to Harvest</p>
            <p className='themeclr mb-3'>{harvest}</p>
            <h5 className='cardsubhead mb-3'>BLKZ to Wallet</h5>
            <p className='themeclr mb-2'>Balance BLKZ in your wallet</p>
            <p className='themeclr'>{balance}</p>
            {!getAccount() ?
            <button onClick={() => setShowConnect(true)} className='darklightbtn w-full'>Unlock Wallet</button>:
            <button onClick={()=> window.location.href = window.location.origin +"/farm"} className='darklightbtn w-full'>Harvest All</button>}
        </div>
        </div>
        </>
    )
}

export default DashStatCard
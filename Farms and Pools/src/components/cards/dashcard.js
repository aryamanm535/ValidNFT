import React, { Component, useEffect, useState } from 'react';
import { getNativeToken } from '../../hooks/UseContract';
import BigNumber from 'bignumber.js';
import { getFarmsInfo, getNativePriceUSD, UseBurnedBalance, UseTotalSupply } from '../../hooks/UseFarms';

const FarmCard = () =>{

    const [marketcap,setMarketCap] = useState("0");
    const [minted,setMinted] = useState("0");
    const [burned,setBurned] = useState("0");
    const [circultingSupply,setcircultingSupply] = useState("0");
    const [totalSupply,settotalSupply] = useState("0");
    const [perBlock,setPerBlock] = useState("0");

    const loadData = async() =>{
        const totalSupply = await UseTotalSupply(getNativeToken());
        const burnedBalance = await UseBurnedBalance();
        const nativePrice = await getNativePriceUSD();
        const farms = await getFarmsInfo();
        const circSupply = totalSupply ? totalSupply.minus(burnedBalance) : new BigNumber(0);
        const cakeSupply = (circSupply);
        const marketCaps = nativePrice.times(circSupply);
        
      
        let eggPerBlock = 0;
        if(farms && farms[0] && farms[0].eggPerBlock){
          eggPerBlock = new BigNumber(farms[0].eggPerBlock).div(new BigNumber(10).pow(18)).toNumber();
        }

        settotalSupply(totalSupply.toNumber().toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }));
        setBurned(burnedBalance.toNumber().toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }))
       setcircultingSupply(circSupply.toNumber().toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }));
      setPerBlock(eggPerBlock);

      setMarketCap(marketCaps.toNumber().toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }));

    }


    useEffect(()=>{
        loadData();
    })



    return(
    
            <div className='gradcard farmstat text-start statcard '>
       
            <h3 className='cardhead'>BLKZ stats</h3>
            <div className='d-flex justify-content-between'>
                <p className='themeclr'>Market cap</p>
                <p className='text-light'>${marketcap}</p>
            </div>
            <div className='d-flex justify-content-between'>
                <p className='themeclr'>Total Minted</p>
                <p className='text-light'>{totalSupply}</p>
            </div>
            <div className='d-flex justify-content-between'>
                <p className='themeclr'>Total Burned</p>
                <p className='text-light'>{burned}</p>
            </div>
            <div className='d-flex justify-content-between'>
                <p className='themeclr'>Circulating Supply</p>
                <p className='text-light'>{circultingSupply}</p>
            </div>
            <div className='d-flex justify-content-between'>
                <p className='themeclr'>New Supply/Block</p>
                <p className='text-light'>{perBlock}</p>
            </div>

            
           
        </div>
    
    )
}

export default FarmCard
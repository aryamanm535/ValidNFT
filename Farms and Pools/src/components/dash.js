import React, { Component, useEffect, useState } from 'react';
import Sidebar from './sidebar';
import DashStatCard from "../components/cards/dashstatcard.js"
import DashCard from "../components/cards/dashcard.js"
import { totalValueLocked } from '../hooks/UseFarms';




const Dash = () =>{
    const [TotalValueLocked ,setTotalValueLocked] = useState("0")
    useEffect(() => {
        totalValueLocked().then((totalValue)=>{
            const tvl = totalValue.toNumber().toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              });
              setTotalValueLocked(tvl);
        })
      }, [TotalValueLocked])
    return(
        <div className='page'>
            <div className=''>
            <Sidebar />
                    <div className='farms'>
                        <div className='container'>
                        {/* <div className='bannercar gradcardblack text-center text-light'>NOTE : We are going for Migration to V3 Farms and Pools for Better Upgradability of Smart Contract, So please Withdraw all the deposited funds on Farms & Pools and Don't Claim the Pending Rewards ! you can collect it V3 </div>
                             */}
                            <div className='row justify-content-center'>
                                <div className='col-12'>
                                    <div className='bannercard gradcard text-center'>
                                        <div className='m-auto'>
                                            <h2 className='text-light'>${TotalValueLocked}</h2>
                                            <p className='my-1 f-18'>Total Value Locked (TVL)</p>
                                            <p className='text-light mb-0'>Across all farms and pools</p>
                                        </div>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className='row justify-content-center'>
                                <div className='col-12'>
                                    <div className='row my-4'>
                                        <div className='col-md-6'>
                                            <DashStatCard />
                                        </div>
                                        <div className='col-md-6'>
                                            <DashCard />
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    )
}

export default Dash
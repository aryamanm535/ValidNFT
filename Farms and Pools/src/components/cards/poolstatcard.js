import React, { Component } from 'react';

const PoolStatCard = () =>{
    return(
        <div className='gradcard farmstat text-start statcard glowbox'>
             <div className='shadowbox'></div>
           <div className='parent_pos'>
            <h3 className='cardhead'>Farms & Staking</h3>
            <h5 className='cardsubhead mb-3'>BLKZ to Harvest</h5>
            <p className='themeclr mb-2'>Locked</p>
            <p className='themeclr mb-3'>~0.00</p>
            <h5 className='cardsubhead mb-3'>BLKZ to Wallet</h5>
            <p className='themeclr mb-2'>Locked</p>
            <p className='themeclr'>~0.00</p>
            <button className='darklightbtn w-full'>Unlock Wallet</button>
        </div>
        </div>
    )
}

export default PoolStatCard
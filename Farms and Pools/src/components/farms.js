import React, { Component, useEffect, useState } from 'react';
import Sidebar from './sidebar';
import Header from './header';

import PoolCards from './cards/poolcard';

import {Tabs ,Tab, Form} from 'react-bootstrap'
import { getFarmsInfo } from '../hooks/UseFarms';
import { sleep } from '../config/Farms';


const Farms = () =>{
    const [key, setKey] = useState('home');
    const [Farms,setFarms] = useState([]);
    const [activeFarms,setActiveFarms] = useState([])
    const [inactiveFarms,setinActiveFarms] = useState([])

    useEffect(()=>{
        // if((localStorage.getItem("Farms"))){
        //     setFarms(JSON.parse(localStorage.getItem("Farms")));
        //     const active =  Farms.filter((farm) => !!farm.isTokenOnly === !!false && farm.multiplier !== '0X')
        //     const inactive = Farms.filter((farm) => !!farm.isTokenOnly === !!false && farm.multiplier === '0X')
        //     setActiveFarms(active);
        //     setinActiveFarms(inactive);
        //     return
        // }
       

        getFarmsInfo().then((data)=>{
            setFarms(data);
            const active =  Farms.filter((farm) => !!farm.isTokenOnly === !!false && farm.multiplier !== '0X')
            const inactive = Farms.filter((farm) => !!farm.isTokenOnly === !!false && farm.multiplier === '0X')
            setActiveFarms(active);
            setinActiveFarms(inactive);
        })
       
      
    },[activeFarms,inactiveFarms,Farms])



    return(
        <div className='page'>
            <div className=''>
            {/* <Header /> */}  <Sidebar />
                
                    <div className='farms'>
                        <div className='container'>
                            <div className='row justify-content-center'>
                                <div className=' col-12'>
                                    <div className='bannercard gradcard'>
                                        <div className='m-auto'>
                                            <h2 className='text-light'>Stake LP tokens to earn BLKZ & XDC</h2>
                                             <p className='text-light'> Just stake some Tokens to Earn High APR(ROI) Low risks.</p>
                                             
                                        </div>
                                        {/* <center> <a href='https://v2.xdcswaps.com/farm' className='darklightbtn boxed me-2 text-decoration-none'> Switch to v2</a> </center> */}
                                    </div>
                                </div>
                            </div>
                            <div className='tab_switch'>

                               {/* <div className='d-flex form-check form-switch'>
                               <label class="switch ">
                                    <input type="checkbox"  />      
                                    <span class="slider round"></span>
                                </label> Staked Only
                               </div> */}
                          
               
{/* <div className="form-check form-switch">
  <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault"/>
  <label className="form-check-label" for="flexSwitchCheckDefault">Staked Only</label>
</div> */}
    <Tabs id="controlled-tab-example"
      activeKey={key} onSelect={(k) => setKey(k)} className="mb-3 activetab mt-0">
      
      <Tab eventKey="home" title="Active">
      <div className='row justify-content-center'>
                                <div className=' col-12'>
                                <hr className='whitebord'/>
                                    <div className='row my-4'>
                                    { activeFarms && activeFarms.map((farm)=>
                                        <div className='col-xl-4 col-md-6'>
                                          { activeFarms && <PoolCards farm={farm} />}
                                        </div>
                                        )}           
                                    </div>
                                    
                                </div>
                            </div>
      </Tab>
      <Tab eventKey="profile" title="Inactive"> 
      <div className='row justify-content-center'>
                                <div className=' col-12'>
                                <hr className='whitebord'/>
                                    <div className='row my-4'>
                                    { inactiveFarms && inactiveFarms.map((farm)=>
                                        <div className='col-xl-4 col-md-6'>
                                          { inactiveFarms && <PoolCards farm={farm} />}
                                        </div>
                                        )}
                                    </div>
                                    
                                </div>
                            </div>
      </Tab>
      
    </Tabs>
  
    </div>


                            
                        </div>
                    </div>
            </div>
        </div>
    )
}

export default Farms
import React, { Component, useEffect, useState } from 'react';
import {Modal, InputGroup, FormControl} from 'react-bootstrap'
import BigNumber from 'bignumber.js';
import { getAccount } from '../../hooks/useAccount';
import { UseUserBalance } from '../../hooks/UseContract';
import { UseRoundValue } from '../../hooks/UseFarms';
import { UserDeposits, Withdrawl } from '../../hooks/UseStake';


const Withdraw = (props)=>{
    const[Withdraw , setWithdraw] = useState(true)
    const [lpName, setlpName] = useState("");
    const [max, setMax] = useState("0.00");
    const [isMax,setIsMax] = useState(false);
    const [val,setVal] = useState("");
    const [maxVal,setMaxVal] = useState("0");
    const [pendingTx,setpendingTx] = useState(false);

    useEffect(()=>{
        if(getAccount()){
            UserDeposits(props?.pid,getAccount()).then((data)=>{
                setMaxVal(data.amount);
                setMax(UseRoundValue(data.amount,18));
            })
        }
        
    },[max,maxVal])

    const onWithdraw = async()=>{
        const amt = isMax ? maxVal : val;
        await Withdrawl(amt,getAccount(),isMax,props?.pid)
        props.onPost();
    }
   
    return (
        <Modal show={Withdraw} className="connectmodal" centered>
        <Modal.Header >
          <Modal.Title className='text-light modalhead'> Withdraw {props?.symbol} </Modal.Title>
          <button type="button" class="close" onClick={() => props.onDismiss()}><span aria-hidden="true">×</span><span class="sr-only"></span></button>
        </Modal.Header>
        <Modal.Body className='p-4 my-3'>
            <div className='Withdrawe deposite'>
                <p className='themeclr text-end fw-600 fs-14'>{new BigNumber(max).toFixed(3)} {props?.symbol} Available</p>
                <InputGroup>
                    <FormControl value={isMax? max : val} onChange={(e)=> { setVal(e.target.value); setIsMax(false);}} placeholder='0' />
                    <InputGroup.Text>{props?.symbol}</InputGroup.Text>
                    <InputGroup.Text><button onClick={()=> {setIsMax(true); setVal(max);}} className='theme-btn'>MAX</button></InputGroup.Text>
                </InputGroup>
                <div className='text-center mt-3'>
                    <button onClick={() => props.onDismiss()} className='darklightbtn px-3 me-3'>Cancel</button>
                    <button onClick={async()=> { setpendingTx(true); await onWithdraw(); setpendingTx(false); props.onDismiss();  }} className='lightdarkbtn px-3'>{pendingTx ? "Withdrawing... " : "Confirm"}</button>
                </div>
                
            </div>
        </Modal.Body>
       
      </Modal>
    );
}


export default Withdraw;
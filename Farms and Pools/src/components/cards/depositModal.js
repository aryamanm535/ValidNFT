import React, { Component, useEffect, useState } from 'react';
import {Modal, InputGroup, FormControl} from 'react-bootstrap'
import BigNumber from 'bignumber.js';
import { getAccount } from '../../hooks/useAccount';
import { UseUserBalance } from '../../hooks/UseContract';
import { UseRoundValue } from '../../hooks/UseFarms';
import { DepositFunds, isEligible } from '../../hooks/UseStake';


const Deposit = (props)=>{
    const[deposit , setDeposit] = useState(true)
    const [lpName, setlpName] = useState("");
    const [max, setMax] = useState("0.00");
    const [isMax,setIsMax] = useState(false);
    const [pendingTx,setpendingTx] = useState(false);
    const [val,setVal] = useState("");
    const [maxVal,setMaxVal] = useState("0");
    const [eligibleBalance,setEligibleBalance] = useState("0.00");

    useEffect(()=>{
        if(getAccount()){
            UseUserBalance(props?.tokenAddress,getAccount()).then((data)=>{
                setMaxVal(data);
                setMax(UseRoundValue(data,18));
            })
            setEligibleBalance((props?.eligible/10**18).toFixed(2));
        }
        
    },[max,maxVal])

    const onDeposit = async()=>{
        const amt = isMax ? maxVal : val;
        await DepositFunds(amt,getAccount(),isMax,props?.pid)
        props.onPost();
    }

    const checkEligible = (amount)=>{
         isEligible(amount,props?.eligible);
    }

   
    return (
        <Modal show={deposit} className="connectmodal" centered>
        <Modal.Header >
          <Modal.Title className='text-light modalhead'> Deposit {props?.symbol} </Modal.Title>
          <button type="button" class="close" onClick={() => props.onDismiss()}><span aria-hidden="true">×</span><span class="sr-only"></span></button>
        </Modal.Header>
        <Modal.Body className='p-4 my-3'>
            <div className='deposite'>
                {/* <p className='themeclr'> Pool Balance : { eligibleBalance} {props?.symbol}</p> */}
                <p className='themeclr text-end fw-600 fs-14'>{new BigNumber(max).toFixed(3)} {props?.symbol} Available</p>
                <InputGroup>
                    <FormControl value={isMax? max : val} onChange={(e)=> { setVal(e.target.value); setIsMax(false); checkEligible(e.target.value)}} placeholder='0' />
                    <InputGroup.Text>{props?.symbol}</InputGroup.Text>
                    <InputGroup.Text><button onClick={()=> {setIsMax(true); setVal(max);}} className='theme-btn'>MAX</button></InputGroup.Text>
                </InputGroup>
                <div className='text-center mt-3'>
                    <button onClick={() => props.onDismiss()} className='darklightbtn px-3 me-3'>Cancel</button>
                    <button onClick={async()=> { setpendingTx(true); await onDeposit(); setpendingTx(false); props.onDismiss(); }} className='lightdarkbtn px-3'>{pendingTx ? "Depositing... " : "Confirm"}</button>
                </div>
                
            </div>
        </Modal.Body>
       
      </Modal>
    );
}


export default Deposit;
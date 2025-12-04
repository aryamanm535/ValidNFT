import React, { Component, useState } from 'react';
import lightlogo from '../images/LogoTextNewWhite.png'
import darklogo from '../images/LogoTextNewDark.png'


const Header = () =>{
    const[show, setShow] = useState(false)
    
    return(
        <div className='header'>
            <div className='d-flex justify-content-between align-items-center px-3 py-3'>
            <div>
                <button className='toggle' onClick={() => setShow(!show)
                }>
                    <svg className='svg' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                <path d="M0 96C0 78.33 14.33 64 32 64H416C433.7 64 448 78.33 448 96C448 113.7 433.7 128 416 128H32C14.33 128 0 113.7 0 96zM0 256C0 238.3 14.33 224 32 224H416C433.7 224 448 238.3 448 256C448 273.7 433.7 288 416 288H32C14.33 288 0 273.7 0 256zM416 448H32C14.33 448 0 433.7 0 416C0 398.3 14.33 384 32 384H416C433.7 384 448 398.3 448 416C448 433.7 433.7 448 416 448z"/></svg>
                </button>
                <img src={darklogo} />
            </div>
            <button className='theme-btn'>Connect</button>

            </div>
        </div>
    )
}

export default Header
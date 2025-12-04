import React, { Component, useState } from 'react';
import {Modal} from 'react-bootstrap'

import Share from '../images/share.svg'
import Copy from '../images/copy.svg'
import { getAccount } from '../hooks/useAccount';

const Logout = (props) =>{
    const[logout ,setLogout ] = useState(true)

    const logOut = ()=>{
        localStorage.clear();
        window.location.reload();
    }

    const copyTextToClipboard = (text) => {
        var textArea = document.createElement("textarea");
      
        //
        // *** This styling is an extra step which is likely not required. ***
        //
        // Why is it here? To ensure:
        // 1. the element is able to have focus and selection.
        // 2. if the element was to flash render it has minimal visual impact.
        // 3. less flakyness with selection and copying which **might** occur if
        //    the textarea element is not visible.
        //
        // The likelihood is the element won't even render, not even a
        // flash, so some of these are just precautions. However in
        // Internet Explorer the element is visible whilst the popup
        // box asking the user for permission for the web page to
        // copy to the clipboard.
        //
      
        // Place in the top-left corner of screen regardless of scroll position.
        textArea.style.position = 'fixed';
        textArea.style.top = 0;
        textArea.style.left = 0;
      
        // Ensure it has a small width and height. Setting to 1px / 1em
        // doesn't work as this gives a negative w/h on some browsers.
        textArea.style.width = '2em';
        textArea.style.height = '2em';
      
        // We don't need padding, reducing the size if it does flash render.
        textArea.style.padding = 0;
      
        // Clean up any borders.
        textArea.style.border = 'none';
        textArea.style.outline = 'none';
        textArea.style.boxShadow = 'none';
      
        // Avoid flash of the white box if rendered for any reason.
        textArea.style.background = 'transparent';
      
      
        textArea.value = text;
      
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
      
        try {
          var successful = document.execCommand('copy');
          var msg = successful ? 'successful' : 'unsuccessful';
          console.log('Copying text command was ' + msg);
        } catch (err) {
          console.log('Oops, unable to copy');
        }
      
        document.body.removeChild(textArea);
      }
      



    return(
        <Modal show={logout}  className="connectmodal logoutmodal" scrollable centered>
            <Modal.Header>
                <Modal.Title className='text-light modalhead'>Your Wallet</Modal.Title>
                <button type="button" class="close" onClick={() =>props.onDismiss()}><span aria-hidden="true">×</span><span class="sr-only"></span></button>
            </Modal.Header>
            <Modal.Body >
                <div className='wallets logouts'>
                   
                    <p className='lighttodark mb-0 fw-400 ellipsis'>{getAccount() ? getAccount() : "No Wallet Connected"}</p>
                    <p><a className='learn my-2 me-3' target="_blank" href={`https://explorer.apothem.network/address/${getAccount()}`} color="primary">
                        View on XinFinScan
                        <img src={Share} className="svg ms-1 themeclr"/></a>

                   
                    <a className='learn my-2' href="#" onClick={()=>copyTextToClipboard(getAccount())} color="primary">
                    Copy address<img src={Copy} className="svg ms-1 themeclr"/></a></p>
                 
                        <button onClick={logOut} class="darklightbtn w-full d-flex justify-content-center">Logout</button></div>
                
            </Modal.Body>
         </Modal>
    )
}

export default Logout
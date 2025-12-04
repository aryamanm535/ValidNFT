import React, {
  forwardRef,
  useImperativeHandle, useState, useEffect
} from 'react';
import Icon1 from "assets/images/icon1.jpg";
import Icon3 from "assets/images/wallet_05.png";
import {toast} from 'react-toastify';
import  config  from '../../lib/config'
import  Link ,{useHistory} from  'react-router-dom'
toast.configure();
let toasterOption = config.toasterOption;

const ConnectModal1 = forwardRef((props, ref) => {
  useImperativeHandle(
    ref,
    () => ({
      async connect_Click() {
        window.$('#connect_modal').modal('show')
        window.$('div').removeClass('modal-backdrop')
      }
    }),
  )
  const history = useHistory();


  var {
    item,
    UserAccountAddr,
    UserAccountBal,
    Service_Fee
  } = props;





  return (

  <></>
  )
})

export default ConnectModal1;
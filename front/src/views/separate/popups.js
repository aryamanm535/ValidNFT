 {/* buy Modal */}
 <div className="modal fade primary_modal" id="buy_modal" tabIndex="-1" role="dialog" aria-labelledby="buy_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="buy_modalLabel">Checkout</h5>
       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body px-0">
       <div className="row mx-0 bor_bot_modal">
         <div className="col-12 col-md-6 px-4">
           <p className="buy_title_sm">Seller</p>
           <p className="buy_title_md">Uniaqua</p>
         </div>
         <div className="col-12 col-md-6 px-4">
           <p className="buy_title_sm text-md-right">Buyer</p>
           <p className="buy_title_md text-md-right">NFTbuyer</p>
         </div>
       </div>
       <div className="bor_bot_modal mb-3">
         <p className="buy_title_md px-4 py-3 text-center mb-0">1.3B WENLAMBO($100)</p>
       </div>
       <div className="row mx-0 pb-3">
         <div className="col-12 col-sm-6 px-4">
           <p className="buy_desc_sm">Your balance</p>
         </div>
         <div className="col-12 col-sm-6 px-4 text-sm-right">
           <p className="buy_desc_sm_bold">2.3B WENLAMBO($100)</p>
         </div>
       </div>
       <div className="row mx-0 pb-3">
         <div className="col-12 col-sm-6 px-4">
           <p className="buy_desc_sm">Service fee</p>
         </div>
         <div className="col-12 col-sm-6 px-4 text-sm-right">
           <p className="buy_desc_sm_bold">0.3B WENLAMBO($100)</p>
         </div>
       </div>
       <div className="row mx-0 pb-3">
         <div className="col-12 col-sm-6 px-4">
           <p className="buy_desc_sm">You will pay</p>
         </div>
         <div className="col-12 col-sm-6 px-4 text-sm-right">
           <p className="buy_desc_sm_bold">2.1B WENLAMBO($100)</p>
         </div>
       </div>
       <form className="px-4">
         <div className="text-center">
           <Button className="create_btn btn-block" data-dismiss="modal" aria-label="Close" data-toggle="modal" data-target="#proceed_modal">Proceed to payment</Button>
           <Button className="btn_outline_red btn-block" data-dismiss="modal" aria-label="Close">Cancel</Button>

         </div>
       </form>
     </div>
   </div>
 </div>
</div>
{/* end buy modal */}
{/* proceed Modal */}
<div className="modal fade primary_modal" id="proceed_modal" tabIndex="-1" role="dialog" aria-labelledby="proceed_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="proceed_modalLabel">Follow Steps</h5>
       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body">
       <form>
         <p className="mt-0 purchase_text text-center">Purchase</p>
         <p className="mt-0 purchase_desc text-center">Send transaction with your wallet</p>

         <div className="text-center my-3">
           <Button className="btn_outline_red btn-block">Inprogress</Button>
         </div>


       </form>
     </div>
   </div>
 </div>
</div>
{/* end proceed modal */}
{/* place_bid Modal */}
<div className="modal fade primary_modal" id="place_bid_modal" tabIndex="-1" role="dialog" aria-labelledby="place_bid_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="place_bid_modalLabel">Place a bid</h5>
       <p className="text-center place_bit_desc">You are about to place a bid for</p>
       <p className="place_bit_desc_2"><span className="text_red mr-2">Uniaqua</span>by<span className="text_red ml-2">NFTbuyer</span></p>


       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body px-0 pt-0">
       <form className="px-4 bid_form">
         <label htmlFor="bid">Your bid</label>
         <div className="input-group mb-3 input_grp_style_1">

           <input type="text" id="bid" className="form-control" placeholder="Enter your bid" aria-label="bid" aria-describedby="basic-addon2" />
           <div className="input-group-append">
             <span className="input-group-text pl-0" id="basic-addon2">USD</span>
           </div>
         </div>

         <div className="input-group mb-3 input_grp_style_1">

           <input type="text" id="bid" className="form-control" value="0.01B" placeholder="Enter your bid" aria-label="bid" aria-describedby="basic-addon2" disabled />
           <div className="input-group-append">
             <span className="input-group-text pl-0" id="basic-addon2">WENLAMBO</span>
           </div>
         </div>
         {/* <label htmlFor="qty">Enter quantity <span className="label_muted pl-2">(30 available)</span></label>
 <div className="mb-3 input_grp_style_1">
<input type="text" id="qty" className="form-control" placeholder="1"  />

</div> */}
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">Your balance</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">2.3B WENLAMBO($100)</p>
           </div>
         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">Your bidding balance</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">0.3B WENLAMBO($100)</p>
           </div>
         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">Service fee</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">1.3B WENLAMBO($100)</p>
           </div>
         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">You will pay</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">1.3B WENLAMBO($100)</p>
           </div>
         </div>

         <div className="text-center">
           <Button className="create_btn btn-block" data-dismiss="modal" aria-label="Close" data-toggle="modal" data-target="#proceed_bid_modal">Place a bid</Button>

         </div>

       </form>
     </div>
   </div>
 </div>
</div>
{/* end place_bid modal */}


{/* place_bid multiple */}
<div className="modal fade primary_modal" id="place_bid_multiple_modal" tabIndex="-1" role="dialog" aria-labelledby="place_bid_multiple_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="place_bid_multiple_modalLabel">Place a bid</h5>
       <p className="text-center place_bit_desc">You are about to place a bid for</p>
       <p className="place_bit_desc_2"><span className="text_red mr-2">Uniaqua</span>by<span className="text_red ml-2">NFTbuyer</span></p>


       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body px-0 pt-0">
       <form className="px-4 bid_form">
         <label htmlFor="bid">Your bid</label>
         <div className="input-group mb-3 input_grp_style_1">

           <input type="text" id="bid" className="form-control" placeholder="Enter your bid" aria-label="bid" aria-describedby="basic-addon2" />
           <div className="input-group-append">
             <span className="input-group-text pl-0" id="basic-addon2">USD</span>
           </div>
         </div>

         <div className="input-group mb-3 input_grp_style_1">

           <input type="text" id="bid" className="form-control" value="0.01B" placeholder="Enter your bid" aria-label="bid" aria-describedby="basic-addon2" disabled />
           <div className="input-group-append">
             <span className="input-group-text pl-0" id="basic-addon2">WENLAMBO</span>
           </div>
         </div>

         <label htmlFor="qty">Enter quantity <span className="label_muted pl-2">(30 available)</span></label>
         <div className="mb-3 input_grp_style_1">
           <input type="text" id="qty" className="form-control" placeholder="1" />

         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">Your balance</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">2.3B WENLAMBO($100)</p>
           </div>
         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">Your bidding balance</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">0.3B WENLAMBO($100)</p>
           </div>
         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">Service fee</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">1.3B WENLAMBO($100)</p>
           </div>
         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">You will pay</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">1.3B WENLAMBO($100)</p>
           </div>
         </div>

         <div className="text-center">
           <Button className="create_btn btn-block" data-dismiss="modal" aria-label="Close" data-toggle="modal" data-target="#proceed_bid_modal">Place a bid</Button>

         </div>

       </form>
     </div>
   </div>
 </div>
</div>
{/* end place_bid modal multiple */}

{/* proceed_bid Modal */}
<div className="modal fade primary_modal" id="proceed_bid_modal" tabIndex="-1" role="dialog" aria-labelledby="proceed_bid_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="proceed_bid_modalLabel">Follow Steps</h5>
       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body">
       <form>
         <div className="media approve_media">
           <i className="fas fa-check mr-3 pro_complete" aria-hidden="true"></i>
           {/* <i className="fa fa-spinner mr-3 spinner_icon" aria-hidden="true"></i> */}
           <div className="media-body">
             <p className="mt-0 approve_text">Approve</p>
             <p className="mt-0 approve_desc">Checking balance and approving</p>
           </div>
         </div>
         <div className="text-center my-3">
           <Button className="btn_outline_red btn-block">Done</Button>
         </div>
         <div className="media approve_media">
           <i className="fas fa-check mr-3" aria-hidden="true"></i>
           <div className="media-body">
             <p className="mt-0 approve_text">Signature</p>
             <p className="mt-0 approve_desc">Create a signatute to place a bid</p>
           </div>
         </div>
         <div className="text-center mt-3">
           <Button className="create_btn btn-block" disabled>Start</Button>
         </div>
       </form>
     </div>
   </div>
 </div>
</div>
{/* end proceed_bid modal */}
{/* SHARE Modal */}
<div className="modal fade primary_modal" id="share_modal" tabIndex="-1" role="dialog" aria-labelledby="share_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="share_modalLabel">Share this NFT</h5>
       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body px-0">
       <div className="row justify-content-center mx-0">
         <div className="col-12 col-sm-6 col-lg-3 px-1">
           <div className="text-center icon_div">
             <i className="fab fa-telegram-plane"></i>
             <p>Telegram</p>
           </div>
         </div>
         <div className="col-12 col-sm-6 col-lg-3 px-1">
           <div className="text-center icon_div">
             <i className="fab fa-twitter"></i>
             <p>Twitter</p>
           </div>
         </div>
         <div className="col-12 col-sm-6 col-lg-3 px-1">
           <div className="text-center icon_div">
             <i className="fab fa-facebook-f"></i>
             <p>Facebook</p>
           </div>
         </div>
         <div className="col-12 col-sm-6 col-lg-3 px-1">
           <div className="text-center icon_div">
             <i className="fab fa-whatsapp"></i>
             <p>Whatsapp</p>
           </div>
         </div>
       </div>

     </div>
   </div>
 </div>
</div>
{/* end SHARE modal */}

{/* accept bid Modal */}
<div className="modal fade primary_modal" id="accept_modal" tabIndex="-1" role="dialog" aria-labelledby="accept_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="accept_modalLabel">Accept bid</h5>
       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body px-0">
       <div className="img_accept text-center">
         <img src={require("../assets/images/img_info.png")} alt="Collections" className="img-fluid" />
       </div>
       <p className="text-center accept_desc">
         <span className="buy_desc_sm">You are about to accept bid for</span>
         <span className="buy_desc_sm_bold pl-2">Uniaqua</span>
         <span className="buy_desc_sm pl-2">from</span>
         <span className="buy_desc_sm_bold pl-2">0xb6631a76645...b7de</span>
       </p>
       <p className="info_title text-center">0.3B WENLAMBO($100) for 1 edition(s)</p>


       <div className="row mx-0 pb-3">
         <div className="col-12 col-sm-6 px-4">
           <p className="buy_desc_sm">Service fee</p>
         </div>
         <div className="col-12 col-sm-6 px-4 text-sm-right">
           <p className="buy_desc_sm_bold">0.3B WENLAMBO($100)</p>
         </div>
       </div>
       <div className="row mx-0 pb-3">
         <div className="col-12 col-sm-6 px-4">
           <p className="buy_desc_sm">You will get</p>
         </div>
         <div className="col-12 col-sm-6 px-4 text-sm-right">
           <p className="buy_desc_sm_bold">2.3B WENLAMBO($100)</p>
         </div>
       </div>
       <form className="px-4">
         <div className="text-center">
           <Button className="create_btn btn-block" data-dismiss="modal" aria-label="Close">Accept bid</Button>
           <Button className="btn_outline_red btn-block" data-dismiss="modal" aria-label="Close">Cancel</Button>

         </div>
       </form>
     </div>
   </div>
 </div>
</div>
{/* end accept bid modal */}

{/* change_price Modal */}
<div className="modal fade primary_modal" id="change_price_modal" tabIndex="-1" role="dialog" aria-labelledby="change_price_modalCenteredLabel" aria-hidden="true" data-backdrop="static" data-keyboard="false">
 <div className="modal-dialog modal-dialog-centered modal-sm" role="document">
   <div className="modal-content">
     <div className="modal-header text-center">
       <h5 className="modal-title" id="change_price_modalLabel">Lower Price</h5>
       <div className="change_price_img_div">
         <img src={require("../assets/images/masonary_04.png")} alt="Collections" className="img-fluid" />
       </div>
       <p className="text-gray font_we_600 font_12">You are about to Lower Price for Ants Net - Awesome Group for 0x3d6785996ghth1245</p>

       <button type="button" className="close" data-dismiss="modal" aria-label="Close">
         <span aria-hidden="true">&times;</span>
       </button>
     </div>
     <div className="modal-body px-0 pt-0">
       <form className="px-4 bid_form">
         <label htmlFor="bid">Actual Price - 2.3B WENLAMBO($100)</label>
         <div className="input-group mb-2 input_grp_style_1">
           <input type="text" id="bid" className="form-control" placeholder="Enter new price" aria-label="bid" aria-describedby="basic-addon2" />
           <div className="input-group-append">
             <span className="input-group-text" id="basic-addon2">WENLAMBO</span>
           </div>
         </div>
         <p className="form_note">Price must be less than the actual price</p>

         {/* <label htmlFor="qty">Enter quantity <span className="label_muted pl-2">(30 available)</span></label>
<div className="mb-3 input_grp_style_1">
<input type="text" id="qty" className="form-control" placeholder="1"  />

</div> */}


         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">Service fee</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">1.3B WENLAMBO($100)</p>
           </div>
         </div>
         <div className="row pb-3">
           <div className="col-12 col-sm-6">
             <p className="buy_desc_sm">You will get</p>
           </div>
           <div className="col-12 col-sm-6 text-sm-right">
             <p className="buy_desc_sm_bold">1.3B WENLAMBO($100)</p>
           </div>
         </div>

         <div className="text-center">
           <Button className="create_btn btn-block" data-dismiss="modal" aria-label="Close">Lower Price</Button>
           <Button className="btn_outline_red btn-block" data-dismiss="modal" aria-label="Close">Cancel</Button>

         </div>

       </form>
     </div>
   </div>
 </div>
</div>
{/* end change_price modal */}

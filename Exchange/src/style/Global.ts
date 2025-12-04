import { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
// @font-face {
//   font-family: HVD_Comic_Serif_Pro;
//   src: url(./fonts/HVD_Comic_Serif_Pro.otf);
// }
// @font-face {
//   font-family: Sofia_Pro_Regular;
//   src: url(./fonts/Sofia_Pro_Regular.otf);
// }
// @font-face {
//   font-family: Sofia_Pro_Semi_Bold;
//   src: url(./fonts/Sofia_Pro_Semi_Bold.otf);
// }
* {
  // font-family: Sofia_Pro_Regular;
  font-family: 'Poppins', sans-serif;
}
  body {
    background-color: ${({ theme }) => theme.colors.background};

    img {
      height: auto;
      max-width: 100%;
    }
  }
  .progress-bar {
    background-color: #be5af8;
    // height: 3px;
  }
  .progress{
    // height: 4px;
  }
  .icon_sidebar
  {
    margin-right: 20px;
  }
  .jpBRLF
  {
  color: #848282;
  font-weight: 700;
  font-size: 16px;
  }
  #swap-page button,#join-pool-button
  {
  border-radius:30px !important;
  color:#fff !important;
  }
  #swap-page button.htxlrH:hover,#join-pool-button:hover {
  background-color:#191919;
  background-image: linear-gradient(45deg,#191919 6%,#191919 59%,#191919);
  opacity:1 !important;
  color:#fff !important;
  }
  button div
  {
  color: rgb(144,150,152);
  font-size: 16px !important;
  font-weight: 600 !important;
  line-height: 1.5 !important;
  margin-right: 16px !important;
  }
  button div#pair
  {
  color:#fff !impotant;
  }
  .hovereff:hover {
    background: lightgray;
    color: #686767;
    opacity: 1 !important;
}
  nav button {
    // background-color: #191919 !important;
    background-image: linear-gradient(90deg,#7d31f5 40%,#a047f7,#c15cf8);
    border-radius:10px !important;
    color:#fff !important;
    font-weight:600;
  }
  nav button:hover {
    background-color: #dc371b !important;
  background-image: linear-gradient(90deg,#c15cf8 40%,#a047f7,#7d31f5);
  border-radius:10px !important;
  color:#fff !important;
  border-color:#dc371b;
  }
  nav button[aria-label="Toggle menu"] {
  background-color: transparent !important;
  border-radius:0px !important;
  background:none !important;
  height:32px !important;
  }
  
  #pair:hover
  {
  background-color:transparent !important;
  }
  .evXgBv .desktop-icon,.desktop-icon
  {
  width:156px !important;
  // margin-top:10px;
  }
  #pool-nav-link,#swap-nav-link,button,a
  {
  box-shadow: 0px 0px 0px 0px rgba(14,14,44,0.4) inset !important;
  }
  .div_padding
  {
  border-bottom: 1px solid #E9EAEB;
  padding: 24px;
  }
  .heading_pool
  {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.1;
  margin-bottom:5px !important;
  }
  .desc_pool
  {
  
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  font-weight: 700;
  }
  nav div[title="Bunny"]
  {
  display:none;
  }
  .menulink div
  {
  font-size:15px !important;
  // color:#848282 !important;
  text-transform:capitalize;
  font-weight: 600;
  font-family: 'Poppins', sans-serif !important;
  }
  div[role="button"] a {
  text-transform: uppercase;
  font-size: 15px;
  font-family: 'Poppins', sans-serif !important;
  }
  .menulink img
  {
  max-width:18px !important;
  min-width:18px !important;
  }
  .menulink svg
  {
  margin-right: 21px;
  }
  nav button[aria-label="Toggle menu"] svg {
  // fill: #2758b4 !important;
  }
  // #swap-page svg
  // {
  // fill:#fff;
  // color:#fff;
  // }
  .bor_radius>div,.bor_radius a
  {
  border-radius:15px;
  }
  .bor_radius div a
  {
  // background-color:transparent;
  }
  .bor_radius div a:hover,.bor_radius div a:hover:not(:disabled):not(.button--disabled):not(:active)
  {
    background: linear-gradient(90deg,#b791f8 40%,#b791f8,#b791f8);
    color: #fff;
  opacity:1 !important;
  }
  .bor_radius div a(:active),.bor_radius div a:active
  {
  background-color: #b791f8 !important;
  color:#fff !important;
  }
  .bor_radius div a:active:not(:disabled):not(.pancake-button--disabled):not(.pancake-button--disabled),
  .bor_radius div a[variant="subtle"] {
  opacity: 1;
  background: linear-gradient(90deg,#b791f8 40%,#b791f8,#b791f8);
    color: #fff;
  }
  #swap-page button,#pool-page-button button
  {
  // background-image: linear-gradient(90deg, #191919  61%, #191919  94%, #191919);
  background-image: linear-gradient(45deg,#191919 6%, #191919 59%, #191919);
  border: 1px solid #191919  !important;
  box-shadow: inset 0px 0px 0px rgba(14,14,44,0.4);
  border-radius:30px !important;
  color:#fff !important;
  font-weight:600;
  }

  #swap-page button.open-currency-select-button,
  #pool-page-button .open-currency-select-button
  {
  background:none !important;
  border:none !important;
  }
  
  #swap-page button.open-currency-select-button:hover,
  #pool-page-button .open-currency-select-button:hover
  {
  background:none !important;
  border:none !important;
  }
  // #pool-page-button .open-currency-select-button svg
  // {
  // fill: #2758b4;
  // color: #2758b4;
  // }
  #swap-page button.btn_icon_center,#swap-page button.btn_icon_center:hover
  {
  border-radius:50% !important;
  }
  #swap-page button:hover,#pool-page-button button:hover
  {
    background-image: linear-gradient(45deg,#f2f0f0 6%, #f2f0f0 59%, #f2f0f0);
  border: 1px solid #f2f0f0 !important;
  box-shadow: inset 0px 0px 0px rgba(14,14,44,0.4);
  border-radius:30px !important;
  opacity:1 !important;
  color:#191919 !important;
  }
  #swap-page button[title="Settings"],
  #swap-page button[title="Recent transactions"],
  .btn_icon_center
  {
  background:none !important;
  border:none !important;
  }
  // .arrow_color_grey .open-currency-select-button svg,
  // #add-liquidity-input-tokena svg,#add-liquidity-input-tokenb svg
  // {
  //   color:#fff !important;
  //   fill: #fff !important;
  // }
  #swap-currency-input,#swap-currency-input>div,
  #swap-currency-output,#swap-currency-output>div,.radius_card,
  #add-liquidity-input-tokena,#add-liquidity-input-tokena>div,
  #add-liquidity-input-tokenb,#add-liquidity-input-tokenb>div
  {
  border-radius:10px;
  }
  div[data-reach-dialog-overlay]
  {
  z-index:21 !important;
  }
  .card_bg_1
  {
  border-radius:10px;
  // background-color:#073594 !important;
  // border-color:#073594 !important;
  // background-image: url('/images/blue_bg.jpg');
  // background-position: center;
  color:#000 !important;
  
  }
  .btn_yellow,#join-pool-button
  {
    background-image: linear-gradient(45deg,#191919 6%,#191919 59%,#191919);
  border: 1px solid #191919  !important;
  box-shadow: inset 0px 0px 0px rgba(14,14,44,0.4);
  border-radius:30px !important;
  color:#fff !important;
  font-weight:600;
  }
  .btn_yellow:hover,#join-pool-button:hover
  {
    background-image: linear-gradient(45deg,#f2f0f0 6%, #f2f0f0 59%, #f2f0f0);
  border: 1px solid #f2f0f0  !important;
  box-shadow: inset 0px 0px 0px rgba(14,14,44,0.4);
  border-radius:30px !important;
  color:#191919 !important;
  }
  // .slippage_btn
  // {
  //   background-color: #e9eaeb !important;
  // }
  #token-search-input
  {
  border:1px solid #ccc;
  }
  .closebtn:hover {
    color:black;
    border:1px solid #b963e4
}
  button[aria-label="Close the dialog"]:hover:not(:disabled):not(.button--disabled):not(:active)
  {
  opacity:1 !important;
  }
  button:hover:not(:disabled):not(.pancake-button--disabled):not(.pancake-button--disabled):not(:active) {
  opacity:1 !important;
  }
  .input_color button,##swap-button
  {
  color:#fff !important;
  }
  .card_bg_1_text
  {
    // color:#000 !important;
  }
  #swap-page .price_icon svg {
  fill: #181818 !important;
  color: #181818 !important;
}
#swap-page .price_icon svg:hover
{
  fill: #524b9f !important;
  color: #524b9f !important;
}
.menulink svg
{
  // fill: #2758b4;
    width: 20px;
}
.bor_radius div a
{
  height:40px !important;
  border-radius:15px !important;
}
.banner_home_1
{
  padding: 32px 32px !important;
  background:linear-gradient(90deg,#7d31f5 40%,#a047f7,#c15cf8); 
    background-position: center;
    height: 170px;
    
    background-size:cover;
    margin: auto auto 25px;
    border-radius: 20px 20px 20px 20px;
    font-weight:600;
    text-align:center !important;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction:column;
    width:100% !important;
}
.banner_home_1~div
{
  background:linear-gradient(90deg,#7d31f5 40%,#a047f7,#c15cf8); 
    background-position: center; 
}
.px-0{
  // padding-left: 0px !important;
    // padding-right: 0px !important;
    padding-top: 0px !important;
    // margin-left: 0px !important;
    // margin-right: 0px !important;
    // max-width:100% !important;
}
.banner_home_1 .bor_radius
{
  margin-bottom:0px !important;
}
.inpt_tran {
  border: 2px solid #fff;
  border-radius: 16px;
  color: #fff;
  background-color: transparent !important;
}
.inpt_tran svg

{
  color: #fff;
  fill: #fff;
}
#swap-page button.btn_icon_center, #pool-page-button button.btn_icon_center 
{
  border-color:#fff !important;
}
@media only screen and (min-width:768px)
{
  .row_grid_full
  {
    display: grid !important; 
    grid-template-columns: 45% 10% 45%;
  }
  .btn_width_area
{
max-width:300px !important;
margin-left:auto;
margin-right:auto;
min-width:300px;

}
.card_bg_1
{
max-width:436px !important;
margin-left:auto;
margin-right:auto;
min-width:436px;

}
.row_grid_full>div
{
  justify-content:center !important;
}
}
.card_bg_1
{
  margin-top:20px;

}
@media only screen and (max-width:767px)
{
  .row_grid_full.gap_mob>div
  {
    margin-top:10px;
    margin-bottom:10px;
  }
  #pool-page-button .row_grid_full>div
  {
    margin-top:10px;
    margin-bottom:10px;
  }
}
@media only screen and (max-width:967px)
{
  .px-0
  {
    padding-left:0px !important;
    padding-right:0px !important;
  }
}
@media only screen and (max-width:575px)
{.px-left-right
  {
    padding-left: 16px;
      padding-right: 16px;
  }

}
@media only screen and (min-width:576px) and (max-width:967px)
{.px-left-right
  {
    padding-left: 24px;
      padding-right: 24px;
  }

}
#swap-page
{
  background: linear-gradient(90deg,#7d31f5 40%,#a047f7,#c15cf8);
  background-repeat: no-repeat;
    background-position: top right;
    background-size: 100% 100%;

}
.banner_home_1
{
  margin-top:30px;
}
button:hover:not(:disabled):not(.button--disabled):not(:active) {
  background-color: inherit !important;
}
.icon_wallet
{
  max-width:32px !important;
}

`

export default GlobalStyle

// import package
import mongoose from 'mongoose';

// import lib
import config from '../config/config';
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const changeprice = new Schema({
    BiddingToken_USD: {
    type: Number,
    default: "",
  },
  XDC_Currency_USD: {
    type: Number,
    default: "",
  },
  XDC_Currency_Name: {
    type: String,
    default: "",
  },
  BiddingToken_Name: {
    type: String,
    default: "",
  },
});


module.exports  = mongoose.model("changeprice", changeprice, "changeprice");

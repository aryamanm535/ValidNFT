import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import Double from 'bson';
import config from '../config/config';
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
var usercollections = mongoose.Schema({
    collectionAddress: {
        type: String,
        require: true
    },
    userAddress: {
        type: String,
        require: true
    },
    collectionName: {
        type: String,
        require: true
    },
    collectionType: {
        type: String,
        require: true
    },
    imageName: {
        type: String,
        require: true
    },
    customurl:{
        type: String
    },
    coverimage:{
        type: String
    },
    swapPrice: {
        type: Number,
        default: 0
    },
    deleted: {
        type: Number,
        default: 0
    },
    Promo: {
        type: Number,
        default: 0
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

usercollections.virtual("id").get(function () {
    return this._id.toHexString();
});

usercollections.set("toJSON", {
    virtuals: true,
});

usercollections.methods.generateJWT = function (payload) {
    var token = jwt.sign(payload, config.secretOrKey);
    return `Bearer ${token}`;
};

var usercollections = mongoose.model("usercollections", usercollections);
module.exports = usercollections;
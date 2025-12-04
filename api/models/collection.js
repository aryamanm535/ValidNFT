import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import Double from 'bson';
import config from '../config/config';
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
var collections = mongoose.Schema({
    tokenDetails: {
        type: Array,
        required: true
    },
    collectionAddress: {
        type: String,
        require: true
    },
    NFTCount: {
        type: String,
        require: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

collections.virtual("id").get(function () {
    return this._id.toHexString();
});

collections.set("toJSON", {
    virtuals: true,
});

collections.methods.generateJWT = function (payload) {
    var token = jwt.sign(payload, config.secretOrKey);
    return `Bearer ${token}`;
};

var collections = mongoose.model("collections", collections);
module.exports = collections;
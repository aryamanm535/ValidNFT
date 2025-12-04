import e from 'express';
import fs from 'fs'
import path from 'path'
import mongoose, {now} from 'mongoose';

var async = require('async');
// import web3 from 'web3'
// var Web3 = new web3(web3.givenProvider || 'wss://rinkeby-light.eth.linkpool.io/ws');

var syncEach = require('sync-each');
const ObjectId = mongoose.Types.ObjectId;
const Config = require(path.resolve('./config/config')).default;
const UserDb = require(path.resolve('./models/User'));
const MyItemAddrDb = require(path.resolve('./models/myItemAddr'));
const CategoryDb = require(path.resolve('./models/category'));
const TokenDb = require(path.resolve('./models/Token'));
const FollowerDB = require(path.resolve('./models/follower'));
const TokenOwnerDb = require(path.resolve('./models/TokenOwner'));
const LikeDb = require(path.resolve('./models/like'));
const FollowDb = require(path.resolve('./models/follow'));
const isEmpty = require(path.resolve('./config/isEmpty'));
const ActivityHelper = require('../helpers/activity-helper');
const MongooseHelper = require('../helpers/mongoose-helper');
const ActivityDb = require(path.resolve('./models/activity'));
const UserCollections = require(path.resolve('./models/usercollection'));
export const UserUpdate = async (req, res) => {
var RetData = {};
RetData.details = {};
RetData.toast = {};
var ReqBody = req.body;
var addr = ReqBody.addr;
let UserDet = await UserDb.findOne({ "curraddress": addr });

let UserUrlAlready = await UserDb.findOne({
	"curraddress": {'$ne': ReqBody.curraddress },
	"customurl": {'$eq': ReqBody.customurl }
});
if(UserUrlAlready) {
	RetData.toast.type = 'error';
	RetData.toast.msg = 'User not available';
	return res.json(RetData);
}

if (UserDet != null) {
	var Resp = await UserDb.findOneAndUpdate(
	{ curraddress: addr },
	{ $set: {
		addr: ReqBody.currAddr,
		name: ReqBody.name,
		personalsite: ReqBody.personalsite,
		customurl: ReqBody.customurl,
		desccription: ReqBody.desccription,
		bio: ReqBody.bio,
		twitter: ReqBody.twitter,
		youtube: ReqBody.youtube,
		facebook: ReqBody.facebook,
		instagram: ReqBody.instagram,
	} },
	{ new: true }
	);
	if(Resp) {
	RetData.details = Resp;
	RetData.toast.type = 'success';
	RetData.toast.msg = 'User profile updated successfully';
	} else {
	RetData.toast.type = 'error';
	RetData.toast.msg = 'User profile not updated';
	}
	res.json(RetData);
} else {
	var NewUser = new UserDb({
	"name": ReqBody.name,
	"personalsite": ReqBody.personalsite,
	"customurl": ReqBody.customurl,
	"curraddress": addr
	})
	NewUser.save(async function (err, Resp) {
	if(Resp) {
		RetData.data = Resp;
		RetData.toast.type = 'success';
		RetData.toast.msg = 'User profile updated successfully';
	} else {
		RetData.toast.type = 'error';
		RetData.toast.msg = 'User profile not updated';
	}
	res.json(RetData);
	})
}
}

export const FollowChange = async (req, res) => {
var RetData = {};
var ReqBody = req.body;
var currAddr = ReqBody.currAddr;
var ParamAccountAddr = ReqBody.ParamAccountAddr;

var FindData = {};
FindData.follower = currAddr;
FindData.owner = ParamAccountAddr;

FollowDb.findOne(FindData)
.then(async (data) => {
	if(data == null) {
	var FollowNew = new FollowDb({
		"owner": ParamAccountAddr,
		"follower": currAddr
	})
	FollowNew.save();
	RetData.ChangeType = 'Follow';
	RetData.toast = {
		type: 'success',
		msg: 'Follow successfully'
	}
	}
	else {
	await FollowDb
	.findOne(FindData)
	.remove();
	RetData.ChangeType = 'Un-Follow';
	RetData.toast = {
		type: 'success',
		msg: 'Un-Follow successfully'
	}
	}
	res.json(RetData);
});
  var RetData = {};
  var ReqBody = req.body;
  var currAddr = ReqBody.currAddr;
  var ParamAccountAddr = ReqBody.ParamAccountAddr;

  var FindData = {};
  FindData.follower = currAddr;
  FindData.owner = ParamAccountAddr;

  FollowDb.findOne(FindData)
  .then(async (data) => {
    if(data == null) {
      var FollowNew = new FollowDb({
        "owner": ParamAccountAddr,
        "follower": currAddr
      })
      FollowNew.save();
      RetData.ChangeType = 'Follow';
      RetData.toast = {
        type: 'success',
        msg: 'Follow successfully'
      }
      RetData.type = 'Follow';
    }
    else {
      await FollowDb
      .findOne(FindData)
      .remove();
      RetData.ChangeType = 'Un-Follow';
      RetData.toast = {
        type: 'success',
        msg: 'Un-Follow successfully'
      }
      RetData.type = 'Un-Follow';
    }

    await ActivityHelper.save({
      createData : {
        action : RetData.type,
        from : currAddr,
        to : ParamAccountAddr,
      }
    });
    res.json(RetData);
  });
}

export const FollowList = async (req, res) => {
var ReqBody = req.body;
var target = ReqBody.target;
var addr = ReqBody.addr;

var FindData = {};
var SelectData = {};
if(target == 'following') {
	FindData.follower = addr;
	SelectData.owner = 1;
} else if(target == 'follower') {
	FindData.owner = addr;
	SelectData.follower = 1;
}

FollowDb.find(FindData,{})
.then((data) => {
	if(data.length == 0) {
	res.json({list:[]});
	}
	else {
	res.json({list:data});
	}
})
.catch((e) => {
	res.json({ "err ": e, list:[] })
})
}

export const ChangeReceiptStatus = async (req, res) => {
var ReqBody = req.body;
var reqStatus = ReqBody.status;
var hashValue = ReqBody.hashValue;
TokenDb.findOneAndUpdate({ "hashValue": hashValue }, { $set: { "status": reqStatus } })
.then((data) => {
	res.json(data)
})
.catch((e) => {
	res.json({ "err ": e })
})
}

export const Details_Get = async (req, res) => {
var ReqBody = req.body;
var RetData = {};
RetData.found = false;
var FindData={};
if(ReqBody.customurl) {
	 FindData = { customurl: ReqBody.customurl };
} else if (ReqBody.addr) {
	 FindData = { curraddress: ReqBody.addr };
} else {
	return res.json(RetData);
}
if(!isEmpty(FindData)){
var Respuser = await UserDb.findOne(FindData);
if(Respuser && Respuser.curraddress) {
	RetData.found = true;
	RetData.User = Respuser;
}
return res.json(RetData);
}
}

export const Details_Get_copy = async (req, res) => {
  var ReqBody = req.query;
  console.log("Finding the User Address",ReqBody);
  var RetData = {};
  RetData.found = false;
  var FindData={};
  if(ReqBody.customurl) {
     FindData = { customurl: ReqBody.customurl };
  } else if (ReqBody.addr) {
     FindData = { curraddress: ReqBody.addr };
  } else {
    return res.json(RetData);
  }
  if(!isEmpty(FindData)){
  var Respuser = await UserDb.findOne(FindData);
  if(Respuser && Respuser.curraddress) {
    RetData.found = true;
    RetData.User = Respuser;
  }
  return res.json(RetData);
  }
  }


export const Details_GetOrSave = async (req, res) => {
var RetData = {};
var ReqBody = req.body;
var FindData = {};
RetData.User = {};
try{
  if(ReqBody.customurl) {
    var FindData = { customurl: ReqBody.customurl }
  } else if (ReqBody.addr) {
    var FindData = { curraddress: ReqBody.addr }
  } else {
    return res.json(RetData)
  }
 if(!isEmpty(FindData)){
var Respuser = await UserDb.findOne(FindData);
if(Respuser && Respuser.curraddress) {
	RetData.found = true;
	RetData.User = Respuser;
	return res.json(RetData);
}
else {
	var SaveRec =new UserDb(
    {
        _id: ReqBody.addr,
        curraddress: ReqBody.addr 
    });
      var data = await	SaveRec.save()
	// .then(data => {
	RetData.User = data;
	return res.json(RetData);
	// })
	// .catch(e => {
	// return res.json(RetData);
	// })
}
}
else{
  //////console.log("no addrs here")
}}
catch(e){
  //console.log(e)
}
}
export const editprofileval = async(req, res, next) => {
  var reqBody=req.body;
  var errors={};
  var urltest= await UserDb.findOne({"curraddress":reqBody.currAddr})
  var urltest= await UserDb.findOne({"curraddress":reqBody.currAddr})
  var urltest2= await UserDb.findOne({"customurl":reqBody.customurl})
 
  var urltest1= await UserDb.findOne({"curraddress":reqBody.currAddr,"customurl":reqBody.customurl})
  if (urltest1==null) {
    if (urltest!=null) {
      if (urltest2!=null) {
    errors.customurl = "Custom url field is exist";}
    }
  } 
  if (!isEmpty(errors)) {
    return res.status(400).json({"errors":errors })
  }
  // else{
  return next()
  // }

  }
  
  export const editprofile = async (req, res) => {
  
  //////console.log('----------FUNCT')   
  var reqBody = req.body;
  var files = req.files;
  let updateData = await UserDb.findOne({ "curraddress": reqBody.currAddr });
  if (updateData) { 
  //////console.log('----------if(updateData)')  //already inserted data
  if (files != null) {
  //////console.log('----------TESTTTTTTTTT')
  var test = await UserDb.findOneAndUpdate(
    { curraddress: updateData.curraddress },  
    {
    
    name: reqBody.name,
    customurl: reqBody.customurl,
    bio: reqBody.bio,
    twitter: reqBody.twitter,
    curraddress: reqBody.currAddr,
    image: files.photo.name,
    youtube:reqBody.youtube,
    instagram:reqBody.instagram,
    email:reqBody.email,
    facebook:reqBody.facebook,
    facebookcheck:reqBody.facebookcheck,
    instagramcheck:reqBody.instagramcheck,
    youtubecheck:reqBody.youtubecheck,
    twittercheck:reqBody.twittercheck
      }
  );
 await fs.mkdir('public/images/' + test._id, { recursive: true },async function (err) {
    if (err) return //////console.log('cannot create public/product_images/ directory');
    //////console.log('public/product_images/ directory created');
  
    var productImage = req.files.photo;
    var path = 'public/images/'+test._id+'/'  + productImage.name;
    await productImage.mv(path, function (err) {
    if (err)
    console.log(err);
    });
  });
  return res.status(200).json({ 'success': true, 'message': "Profile details updated successfully", test })
  
  } else {
  //////console.log('----------if(1stElse)') 
  var test = await UserDb.findOneAndUpdate(
    { curraddress: updateData.curraddress },
    {
    
      name: reqBody.name,
      customurl: reqBody.customurl,
      bio: reqBody.bio,
      twitter: reqBody.twitter,
      curraddress: reqBody.currAddr,
      // image: files.photo.name,
      youtube:reqBody.youtube,
      instagram:reqBody.instagram,
      email:reqBody.email,
      facebook:reqBody.facebook,
      facebookcheck:reqBody.facebookcheck,
    instagramcheck:reqBody.instagramcheck,
    youtubecheck:reqBody.youtubecheck,
    twittercheck:reqBody.twittercheck
    }
  );
  return res.status(200).json({ 'success': true, 'message': "Profile details updated successfully", test })
  }
  
  } else { /// new record inserted
 
 
  if (files != null) {
  var user = new UserDb({
    "_id": reqBody.currAddr,
    "name": reqBody.name,
    "youtube": reqBody.youtube,
    "customurl": reqBody.customurl,
    "bio": reqBody.bio,
    "twitter": reqBody.twitter,
    "curraddress": reqBody.currAddr,
    "image": files.photo.name,
    "instagram":reqBody.instagram,
    "facebook":reqBody.facebook,
    "email":reqBody.email,
    facebookcheck:reqBody.facebookcheck,
    instagramcheck:reqBody.instagramcheck,
    youtubecheck:reqBody.youtubecheck,
    twittercheck:reqBody.twittercheck

  })
  user.save(async function (err, result) {
    if (err) {
      res
      .status(500)
      .json({ success: false, errors: { messages: "Error on server" } });
    }
   await fs.mkdir('public/images/' + user._id, { recursive: true },async function (err) {
      if (err) return //////console.log('cannot create public/product_images/ directory');
      var productImage = req.files.photo;
      var path = 'public/images/user/' + productImage.name;
     await productImage.mv(path, function (err) {
        if (err)
        console.log(err);
      });
      });
  
  
    return res.status(200).json({ 'success': true, 'message': "Profile details updated successfully", result })
  })
  } else {
    var user = new UserDb({
     "_id": reqBody.currAddr,
    "name": reqBody.name,
    "youtube": reqBody.youtube,
    "customurl": reqBody.customurl,
    "bio": reqBody.bio,
    "twitter": reqBody.twitter,
    "curraddress": reqBody.currAddr,
      "email":reqBody.email,
    "instagram":reqBody.instagram,
    "facebook":reqBody.facebook,
    facebookcheck:reqBody.facebookcheck,
    instagramcheck:reqBody.instagramcheck,
    youtubecheck:reqBody.youtubecheck,
    twittercheck:reqBody.twittercheck
  })
    UserDb.save(function (err, result) {
      if (err) {
        //////console.log("errrrrrrrrr", error)
        res
      .status(500)
      .json({ success: false, errors: { messages: "Error on server" } });
      }
      return res.status(200).json({ 'success': true, 'message': "Profile details updated successfully", result })
    })
  }
  }
  }
  
  export const getprofile = async (req, res) => {
    var reqBody = req.body;
      ////console.log('lastone',reqBody);
      UserDb.findOne({ 'curraddress': reqBody.currAddr }, (err, userData) => {
        if (err) {
      return res
      .status(200)
      .json({ success: false, errors: { messages: "Error on server" } });
        }
        ////console.log("all dhfhasdghfasgfsafa ",userData)
        return res
      .status(200)
      .json({ success: true, userValue: userData });
    });
  }
  
  
  export const coverimagevalidations = async (req, res) => {
	let errors = {};
	let file = req.files;
	//////console.log(req.files.image.name, '----------fileee')
	//////console.log("````````````````````````````````````````````````````" + JSON.stringify(req.body))
	//////console.log('`````````````````````````````````````````````````````````````'+JSON.stringify(errors))
	let imageFormat = /\.(png|PNG|gif|WEBP|webp|JPEG|jpg|JPG)$/;
	if (file == null) {
			errors.file = "Image is Required"
	} else if (!imageFormat.test(req.files.image.name)) {
			errors.file = "Please select valid image."
	} else if (10000000 < req.files.image.size) {  // 10 MB
			errors.file = "Too large. Please upload within 5MB"
	}
	//////console.log('`````````````````````````````````````````````````````````````'+JSON.stringify(errors))
	if(!isEmpty(errors)) {
	  return res.status(400).json({ "errors": errors });
	}
	//////console.log('`````````````````````````````````````````````````````````````'+JSON.stringify(errors))
	return res.status(200).json({ "errors": errors });
}


export const coverImage = async (req, res) => {
	var files = req.files;
	//////console.log("files", files)
	var reqBody = req.body;
	let updateData = await UserDb.findOne({ "curraddress": reqBody.accounts });
	if (updateData !=null) {
		//////console.log("44444444444444444444444444444",updateData)
		UserDb.findOneAndUpdate(
			{ "curraddress": updateData.curraddress },
			{"$set":{

			"coverimage": req.files.coverimage.name
			}}
		)
		.exec((err,test)=>{
			if(err) return //////console.log(err)
			//////console.log("2121212122222222222222222222222222222222222222222222222222222222",test)
			fs.mkdir('public/images/coverimages/' + test._id, { recursive: true }, function (err) {
				if (err) return ////   //  //////console.log("('cannot create public/product_images/ directory');
				var productImage = req.files.coverimage;
				var path = 'public/images/coverimages/' + test._id + '/' + req.files.coverimage.name;
			productImage.mv(path, function (err) {
				if (err)
					console.log(err);
			});
		});
		//////console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$",test)
		return res.status(200).json({ 'success': true, 'message': "Profile details updated successfully", test })
		})
		// .catch(()=>{
		//   //////console.log(e)
		// })
	} else {
	
		var test = new UserDb({
			"curraddress": reqBody.accounts,
			"coverimage": files.coverimage.name
		})
		test.save(function (err, result) {
			if (err) {
			res
				.status(500)
				.json({ success: false, errors: { messages: "Error on server" } });
			}
			fs.mkdir('public/images/coverimages/' + test._id, { recursive: true }, function (err) {
			if (err) return //   //  //////console.log("('cannot create public/product_images/ directory');

			var productImage = req.files.coverimage;
			var path = 'public/images/coverimages/' + test._id + '/' + req.files.coverimage.name;
			productImage.mv(path, function (err) {
			if (err)
				console.log(err);
			});
		});
			return res.status(200).json({ 'success': true, 'message': "Please Create profile first",test })
		})
	}
	}

	
	export const pics1 = async (req, res) => {
	var files = req.files;
	//////console.log("files", req.body)
	//////console.log("files", files)
	var reqBody = req.body;
	let updateData = await UserDb.findOne({ "curraddress": reqBody.addr });
		if (updateData !=null) {
			//////console.log(updateData)
			return res.status(200).json({ 'success': true, 'message': "image get successfully","_id":updateData._id, "coverimage":updateData.coverimage,"image":updateData.image })
		} else {
			return res.status(200).json({ 'success': true, 'message': "Please Create profile first" })
		}
	}

	export const getfollowers = async (req,res) => {
		try {
      //console.log("+++++++++++++++++++++++++++++++++++++++++++++++",req.body)
			var currAddress = req.body.curraddress? String(req.body.curraddress):{$ne:''};
			var tab = req.body.tab;
			if ( tab == 'follower' ){
      
				var data = await FollowerDB.aggregate(
						[{
							"$match" : {
								userAddress : { "$eq" :currAddress } }
							},
							{
								$lookup : {
									from: "users",
									localField: "followerAddress",
									foreignField: "curraddress",
									as: "user"
								}
							},{
                $unwind:{
                  path:'$user',
                  preserveNullAndEmptyArrays:true
                }
              },{
                $project:{
                  _id:1,
                  userAddress:1,
                  followerAddress:1,
                  timestamp:1,
                  user:{
                    _id:'$user._id',
                    name:'$user.name',
                    image:'$user.image',
                    customurl:'$user.customurl',
                    bio:'$user.bio',
                    curraddress:'$user.curraddress'
                  }
                }
              }
              
					]
				)
			}
      
      else {
				var data = await FollowerDB.aggregate(
					[{
						"$match" : {
							followerAddress : { "$eq" : currAddress } }
						},
						{
							$lookup : {
								from: "users",
								localField: "userAddress",
								foreignField: "curraddress",
								as: "user"
							}
						},{
              $unwind:{
                path:'$user',
                preserveNullAndEmptyArrays:true
              }
            },{
              $project:{
                _id:1,
                userAddress:1,
                followerAddress:1,
                timestamp:1,
                user:{
                  _id:'$user._id',
                  name:'$user.name',
                  image:'$user.image',
                  customurl:'$usercustomurl',
                  bio:'$user.bio',
                  curraddress:'$user.curraddress'
                }
              }
            }
					]
				)

			}
			////console.log(">>>following",JSON.stringify(data))
			return res.json({
				success: true,
				list: data,
			});
		}catch(err) {
      ////console.log(">>>following",JSON.stringify(err))
	
			return res.json({
				err: err,
				success: false,
				msg: "Error on server",
			  });
		}
	}
	export const followUnfollow = async (req, res) => {
		var reqBody = req.body;
		var { curraddress , followeraddress } = reqBody
		var isFollow = await FollowerDB.find( {userAddress : curraddress, followerAddress : followeraddress});
		//////console.log(isEmpty(isFollow));
		if (!isEmpty(isFollow)) {
			var unfollow = await FollowerDB.remove( {userAddress : curraddress, followerAddress : followeraddress});
      await ActivityHelper.save({
        createData: {
          action: 'unfollow',
          from: followeraddress,
          to:curraddress,
          activity:' UnFollowed ',
        }
      });
			return res.json({
				success: true,
				message : "Unfollow"
			});
		} else {
			var follow = new FollowerDB( { userAddress :  curraddress , followerAddress : followeraddress })
			var data = await follow.save();
      await ActivityHelper.save({
        createData: {
          action: 'follow',
          from: followeraddress
          
          ,
          to:curraddress,
          activity:' Followed ',
         }
      });
			//////console.log('save',data);
			return res.json({
				success: true,
				message : "Follow"
			});
		}
	}
	
	export const checkFollower = async(req,res) => {
		var reqBody = req.body;
		var { curraddress , followeraddress } = reqBody
		var isFollow = await FollowerDB.find( {userAddress : curraddress, followerAddress : followeraddress});
	
		if (!isEmpty(isFollow)) {
			return res.json({
				success: true,
				message : "Unfollow"
			});
		} else {
			return res.json({
				success: true,
				message : "Follow"
			});
		}
	}
  export const Activity = async (req, res) => {
    var RetData = {};
    var ReqBody = req.body;
    var ReqParams = req.params;
  
    var addr = ReqBody.addr;
  
    var limitQuery = {};
    if(ReqParams.from == 'header') {
      limitQuery.limit = 10;
    }
  
    var findData = {
      tokenOwner:addr,
      balance: {$gt:0}
    };
  
    //////console.log('limitQuery : ', limitQuery, 'findData : ', findData);
  
    TokenOwnerDb.find(findData, {}, limitQuery, (err, respData) => {
      var tokenCounts = [];
      for (let i = 0; i < respData.length; i++) {
        const element = respData[i];
        tokenCounts.push(element.tokenCounts);      
      }
      var matchData = {};
      matchData.status = 'new';
      // matchData.tokenCounts = {$in : tokenCounts};
      matchData.to = {$eq : addr};
  
      // matchData['$or'] = [
      //   { tokenCounts : {$in : tokenCounts} },
      //   { to : {$eq : addr} }
      // ];
  
      //////console.log('matchData : ', matchData);
  
      var query = [
        {
          $match : matchData
        },
        {
          $lookup: {
            from: "users",
            localField: "from",
            foreignField: "curraddress",
            as: "from_users"
          },
        },
        {
          $unwind: {
            path: '$from_users',
            preserveNullAndEmptyArrays: true,
          }
        },
        {
          $lookup: {
            from: "tokens",
            localField: "tokenCounts",
            foreignField: "tokenCounts",
            as: "tokens"
          },
        },
        {
          $unwind: {
            path: '$tokens',
            preserveNullAndEmptyArrays: true,
          }
        },
      ]
      ActivityDb.aggregate(query, (err, respData) => {
        if(respData) {
          RetData.list = respData;
        }
        res.json(RetData);
      });
    });
  }
  



  export const AddnewsMail = async (req, res) => {
    var email = req.body.data;
    console.log("nefreoifnmriowemfr",email)
    let newmail = new EmailTemplate({
      identifier:email
    })
    EmailTemplate.findOne({ "identifier": email })
    .then((data) => {
      if(!isEmpty(data) && data.length != 0)
      {
        if(data.status)
        {
        res.json({"Message":"Email Already Exists","Success":true})
        }
        else
        {
          EmailTemplate.updateOne({_id:data._id},{status:true},{new:true}).then((result) => {
            res.json({"Message":"Email Successfully Added","Success":true}).catch((error) => {
              res.json({"Message":error,"Success":false})
            })
          })
        }
      }
      else{
        newmail.save().then((data) => {
          res.json({"Message":"Email Successfully Added","Success":true})
        }).catch((error) => {
          res.json({"Message":error,"Success":false})
        })
      }
    })
    .catch((e) => {
      res.json({"Message":"Action Failed"+e,"Success":false})
    })
    }
 

    // export const Collectibleval = async (req, res) => {
    //   console.log("fgjhkdwbvfhudedb", req.body);
    //   var retJson = {};
    //   var reqBody = req.body;
    //   var errors = {};
    //   ////////////console.log('reqBody', reqBody);
    
    //   var data = {};
    //   // data.tableName = UserCollections;
    //   // data.findData = { "collectionName": reqBody.collectionName} ||{"customurl": reqBody.customurl }
    //   // // data.findData1 = { "customurl": reqBody.customurl }
    //   // data.selectData = { "collectionName": 1 } || {"customurl": 1};
    
    
    //   var resp = await UserCollections.find({ $or: [{ "collectionName": reqBody.collectionName},{"customurl": reqBody.customurl} ] });
    //   console.log("gfjnbijfnbijgf", resp);
    //   if (resp.length > 0) {
    //     errors.collectionName = "Name Exits";
    //     errors.customurl = "custom url Exits";
    //   }
    //   retJson.errors = errors;
    //   return res.status(200).json(retJson.errors);
    // }

    // export const Collectibleval = async (req, res) => {
    //   console.log("fgjhkdwbvfhudedb", req.body);
    //   var retJson = {};
    //   var reqBody = req.body.formValue;
    //   console.log("sarqehgyrsah",)
    //   var errors = {};
    //   ////////////console.log('reqBody', reqBody);
    
    //   var data = {};
    
    //   // data.tableName = UserCollections;
    //   // data.findData = { "collectionName": reqBody.collectionName} ||{"customurl": reqBody.customurl }
    //   // // data.findData1 = { "customurl": reqBody.customurl }
    //   // data.selectData = { "collectionName": 1 } || {"customurl": 1};
    // console.log("earhgsrth", reqBody.customurl,reqBody.collectionName)
    
    //   var resp = await UserCollections.find({ $or: [{ "collectionName": reqBody.collectionName},{"customurl": reqBody.customurl} ] })
    //   console.log("gfjnbijfnbijgf", resp);
    //   if (resp.length > 0) {
    //     errors.collectionName = "Name Exits";
    //     errors.customurl = "custom url Exits";
    //   }
    //   retJson.errors = errors;
    //   return res.status(200).json(retJson.errors);
    // }
    

    export const Collectibleval = async (req, res) => {
      // console.log("fgjhkdwbvfhudedb", req.body);
      var retJson = {};
      var reqBody = req.body.formValue;
      console.log("sarqehgyrsah",)
      var errors = {};
      ////////////console.log('reqBody', reqBody);
    
      var data = {};
    
    
    // console.log("earhgsrth", reqBody.customurl,reqBody.collectionName)
    
      var resp = await UserCollections.find({ $or: [{ "collectionName": reqBody.collectionName},{"customurl": reqBody.customurl} ] })
      // console.log("gfjnbijfnbijgf", resp.collectionName,reqBody.collectionName ,"fsadrygsrhtsh",resp);
      if (resp.length > 0) {
      resp.map((item)=>
      {
    
    //  console.log("Zdhzfsfrt",item)
    //  console.log("gfjnbijfnbijgf", item.collectionName,reqBody.collectionName );
     if( item.collectionName===reqBody.collectionName) 
     {
      errors.collectionName = "Name Exits";
     }
    if(item.customurl===reqBody.customurl)
      {  
        errors.customurl = "custom url Exits";
      }
    })
      }
      retJson.errors = errors;
      return res.status(200).json(retJson.errors);
    }



    // export const setUserCollection = async (req, res) => {

    //   try {
    //     console.log("kjidhgthftghwhfir", req.body, req.files);
    //     var ReqFiles = req.files;
    //     console.log("fbfdbfdbfb", ReqFiles);
    //     var Creator = req.body.userAddress;
    //     var ImageName = (ReqFiles.Image !== undefined) ? ReqFiles.Image.name : "";
    //     var coverName = (ReqFiles.coverImage !== undefined) ? ReqFiles.coverImage.name : "";
    //     console.log("mfglkbnmfdkbnmlod", ImageName, coverName);
    //     // const { data, name, mimetype } = ReqFiles.Image;
    //     const timestamp = new Date().toISOString();
    //     var ref = `${timestamp}.webp`;
    //     console.log("comming here");
    //     if (coverName) {
    //       console.log("ghbpgmjbhokg", coverName);
    //       var UploadFullPath1 = 'public/coverphoto/' + Creator + '/' + ref;
    //       await fs.mkdir('public/coverphoto/' + Creator, { recursive: true }, async function (err) {
    //         // if (err) return;
    //         if (coverName != "" && ReqFiles && ReqFiles.coverImage) {
    //           console.log(Creator)
    //           console.log("ghfgggfhjhgfjnhdfgh", ReqFiles.coverImage);
    //           if (coverName != "" && ReqFiles && ReqFiles.coverImage) {
    //             console.log("ghfghdfgh", ReqFiles.coverImage);
    //             ReqFiles.coverImage.mv(UploadFullPath1, function (err) {
    //               if (err) return;
    //             });
    //           }
    //         }
    //       })
    //     } else {
    //       console.log("errrrrrr");
    //     }
    //     console.log("comming here image");
    //     if (ImageName) {
    //       console.log("bgfgdbbfdbd", ImageName);
    //       var UploadFullPath = 'public/collectionLogo/' + Creator + '/' + ref;
    //       await fs.mkdir('public/collectionLogo/' + Creator, { recursive: true }, async function (err) {
    //         if (err) return;
    //         if (ImageName != "" && ReqFiles && ReqFiles.Image) {
    //           ////console.log(Creator)
    //           if (ImageName != "" && ReqFiles && ReqFiles.Image) {
    //             ReqFiles.Image.mv(UploadFullPath, function (err) {
    //               if (err) return;
    //             });
    //           }
    //         }
    //       })
    //     } else {
    //       console.log("gojbhngijbngijonb errrorrrr");
    //     }
    //     var newCollectiondata = new UserCollections({
    //       userAddress: req.body.userAddress,
    //       collectionName: req.body.collectionName,
    //       collectionType: req.body.collectionType,
    //       customurl: req.body.customurl,
    //       imageName: ref,
    //       coverimage: ref
    //     })
    //     console.log("mgbijfdhnbgij", newCollectiondata);
    //     await newCollectiondata.save().then((data) => {
    //       if (data) {
    //         res.json({ soci: data, Message: "success" })
    //       }
    //       else {
    //         console.log('nfts if 2')
    //         res.json([])
    //       }
    //     })
    //       .catch((error) => {
    //         res.json([])
    //       })
    
    //   }
    //   catch (e) {
    //     console.log("setUserCollection Catch block Running")
    //   }
    // }

    export const setUserCollection = async (req, res) => {

      try {
    var reqBoby = req.body
    // console.log("dafhbgsaftdh",reqBoby)
    //     var colladdr = reqBoby.colladdr
    //     var type = reqBoby.type
    //     var counts = reqBoby.counts
    //     var from = reqBoby.from
    // console.log("hjgujlyfglou",from,counts,type,colladdr)
    // if(from == 'FindOwner')
    
    // {
    //   var web3 = new Web3(Config.provider);
    //     console.log("sgsdrg",type)
    //     if(type == 'ERC721')
    //     {
    //     var CoursetroContract1 = new web3.eth.Contract(ERC721,colladdr);
      
    //     var tokenOwner= await CoursetroContract1.methods.ownerOf(counts).call(function(err,res){
    //       if(!err){
    //           console.log('ftsghsfth',res);
    //       } else {
    //           console.log("vsdfbgdfhnbfgd",err);
    //       }}
    //     )
    //     console.log("zsdhbgsftj",tokenOwner)
      
     
    //     }
    //     if(type == 'ERC1155')
    //     {
    //       var CoursetroContract1 = new web3.eth.Contract(ERC1155,colladdr);
    //       var tokenOwner= await  CoursetroContract1.methods.ownerOf(counts).call();
    //       console.log("dhbsfrtjhn",tokenOwner)
    //     }
      
    //     if(tokenOwner)
    //     {
         
    //       res.json({ owner: tokenOwner, Message: "success" })
    //     }
    //     else
    //     {
    //       res.json({ owner: [], Message: "success" })
    //     }
    
    
    // }
    // else
    //   {
        // console.log("kjidhgthftghwhfir userAddress", req.body);
        var reqBody = req.body
        var ReqFiles = req.files;
        // console.log("fbfdbfdbfb", ReqFiles);
        var Creator = reqBody.userAddress.toLowerCase();
        if(ReqFiles != null)
        {
        var ImageName = (ReqFiles.Image !== undefined) ? ReqFiles.Image.name : "";
        var coverName = (ReqFiles.coverImage !== undefined) ? ReqFiles.coverImage.name : "";
        }
        else{
          var ImageName = '';
          var coverName = ''
        }
        // console.log("arehstfgh",isEmpty(coverName))
        var collAddr = (reqBody.collectionType =='SINGLE')? reqBody.Single : reqBody.Multiple
       
    // console.log("dsrhsfthsfh",collAddr)
        var nametest = await UserCollections.findOne({ "collectionName": reqBody.collectionName })
        console.log("asrges",nametest)
    
        // console.log("mfglkbnmfdkbnmlod", ImageName, coverName);
        // const { data, name, mimetype } = ReqFiles.Image;
        const timestamp = Date.now();
        if(isEmpty(coverName) == false)
        {
        var refCover = `${timestamp}.webp`;
        }
        if(isEmpty(ImageName) == false)
        {
        var refImg = `${timestamp}.webp`;
        }
        // console.log("comming here");
        console.log("!isEmpty(coverName",!isEmpty(coverName))
        if (coverName) {
          // console.log("ghbpgmjbhokg", coverName);
          var UploadFullPath1 = 'public/coverphoto/' + Creator + '/' + refCover;
          await fs.mkdir('public/coverphoto/' + Creator, { recursive: true }, async function (err) {
            // if (err) return;
            if (coverName != "" && ReqFiles && ReqFiles.coverImage) {
              console.log(Creator)
              // console.log("ghfgggfhjhgfjnhdfgh", ReqFiles.coverImage);
              if (coverName != "" && ReqFiles && ReqFiles.coverImage) {
                // console.log("ghfghdfgh", ReqFiles.coverImage);
                ReqFiles.coverImage.mv(UploadFullPath1, function (err) {
                  if (err) return;
                });
              }
            }
          })
          
        } 
        
        else {
          console.log("errrrrrr");
        }
        // console.log("comming here image");
        if (ImageName) {
          // console.log("bgfgdbbfdbd", ImageName);
          var UploadFullPath = 'public/collectionLogo/' + Creator + '/' + refImg;
          await fs.mkdir('public/collectionLogo/' + Creator, { recursive: true }, async function (err) {
            if (err) return;
            if (ImageName != "" && ReqFiles && ReqFiles.Image) {
              ////console.log(Creator)
              if (ImageName != "" && ReqFiles && ReqFiles.Image) {
                ReqFiles.Image.mv(UploadFullPath, function (err) {
                  if (err) return;
                });
              }
            }
          })
        } 
        
        
         if(nametest)
        {
          console.log("find............")
    
    var cover ={coverimage: refCover}
    var image ={  imageName: refImg}
    var all = { imageName: refImg,coverimage: refCover}
    
    if(isEmpty(ImageName) == true)
    {
      var data = cover
    }
    else if(isEmpty(coverName) == true)
    {
      var data = image
    }
    else if(isEmpty(ImageName) == false  && isEmpty(coverName) == false){
      var data = all
    }
    
    console.log("dfbhdfgtjh",data)
    
          var Resp = await UserCollections.findOneAndUpdate(
            { collectionName: reqBody.collectionName  },
            {
              $set: data
            },
            { new: true }
          );
          console.log("dahsfrth",Resp)
          if(Resp)
          {
            console.log("dahsfrth",Resp)
            res.json({ soci: Resp, Message: "success" })
          }
          else{
            console.log('nfts if 2')
            res.json([])
          }
        }
      
    //     else if(req.body.collectionAddress != '') {
    
    
    
    //       console.log("newwwwwwwwwwwwwwwwwwwwwwww........")
        
    //  console.log("sdfv")
    //     const serverUrl = Config.MoralisserverUrl;
    //     console.log("Dsfh")
    //     const appId = Config.MoralisappId;
    //     //console.log("tbhstdrf",appId)
    //     Moralis.start({ serverUrl, appId });
    //     var colll_address = String(req.body.collectionAddress).toLowerCase()
    
    //     console.log("vgsdh",colll_address)
    //     Collection.find({ collectionAddress: colll_address }).then(async (nftexist) => {
    //       console.log("dfthbsfjh")
    //         const options = { chain: "mainnet", address: colll_address, limit:499 };
    //        console.log("hgfkjgggggggggg",options)
    //         const NFTs = await Moralis.Web3API.token.getAllTokenIds(options);
    //          console.log("agfra",NFTs.result[0])
    
    
    //   var web3 = new Web3(Config.provider);
    
    
    
    
    //   if(NFTs.result[0].contract_type == 'ERC721')
    //   {
    //     console.log("asdfgsadrh",NFTs.result[0].contract_type)
    //   var Contract = new web3.eth.Contract(ERC721,colll_address);
    //   console.log("dfsbhsfhdnh",Contract);
    //   var Owner1= await Contract.methods.owner().call();
    //   console.log("dfsbhsfhdnh222222222222.",Owner1);
    //   var Owner=Owner1.toLowerCase()
    //   console.log("adrghsrfth",Owner)
     
    //   }
    //   else if(NFTs.result[0].contract_type == 'ERC1155')
    //   {
    //     var Contract = new web3.eth.Contract(ERC1155,colll_address);
    //     console.log("ghjkyfg",colll_address)
    //     var Owner1= await Contract.methods.owner().call();
    //     console.log("dsgbdsf",Owner1)
    //     var Owner=Owner1.toLowerCase()
    //     console.log("adrghsnhjjfghjmrfth",Owner)
    //   }
    
    
    
    //       if (NFTs && NFTs.result   && NFTs.result.length > 0) {
    //         //console.log("sagserh",NFTs.result[0])
    //         var NewData = {
    //           tokenDetails: NFTs.result,
    //           collectionAddress: colll_address.toLowerCase(),
    //           NFTCount: NFTs.result.length,
    //           contractType:NFTs.result[0].contract_type,
    //           collectionName:NFTs.result[0].name,
    //           owner:Owner,
            
    //         }
    //         //console.log("adsgsdehbg",NewData)
    //         if (nftexist.length == 0  && collectionTest == null) {
    //           var NewNfts = new Collections(NewData);
    //           await NewNfts.save().then((data) => {
    //             //console.log('data>>>>>');
    //           }).catch((error) => {
    //            // console.log('data error>>>>>', error);
    //           });
    //         }
    //         else {
    //           //console.log("Refresh meta is Working")
    //           await Collections.update({ "collectionAddress": colll_address }, { "$set": { "tokenDetails": NFTs.result, "NFTCount": NFTs.total} })
    //             .then((data) => {
    //              // console.log("nft collection data", data);
    //             }).catch((error) => {
    //               //console.log("nft collection error", error);
    //             })
    //         }
    //       }
    
    
    
    //       var newCollectiondata = new UserCollections({
    //         userAddress:reqBody.userAddress,
    //         collectionName: reqBody.collectionName,
    //         collectionType: req.body.collectionType,
    //         customurl: req.body.customurl,
    //         imageName: refImg,
    //         coverimage: refCover
    //       })
      
    //       await newCollectiondata.save().then((data) => {
    //         if (data || NFTs && NFTs.result   && NFTs.result.length > 0) {
    //           var Data = 
    //           {
    //             data,
    //             NFTs
    //           }
    //           res.json({ soci: Data , Message: "success" })
    //         }
    //         else {
    //           console.log('nfts if 2')
    //           res.json([])
    //         }
    //       })
       
    //         .catch((error) => {
    //           res.json([])
    //         })
    
    //     })
    
    //   }
      else{

        var trimName = req.body.collectionName.trim()
    console.log("snmdvfnsdkjvfbhnk",trimName);
        var newCollectiondata = new UserCollections({
          userAddress:reqBody.userAddress,
          collectionName: trimName,
          collectionType: req.body.collectionType,
          customurl: req.body.customurl,
          imageName: refImg ? refImg : '' ,
          coverimage: refCover ? refCover : ''
        })
    
        await newCollectiondata.save().then((data) => {
          if (data ) {
            
            res.json({ soci: data , Message: "success" })
          }
          else {
            console.log('nfts if 2')
            res.json([])
          }
        })
     
          .catch((error) => {
            res.json([])
          })
    
      }
     
      
      
      // }
    
    }
      catch (e) {
        console.log("setUserCollection Catch block Running",e)
      }
    }
    

    export const getUserCollection = async (req, res) => {
      try {
        console.log("getUserCollectionsdsgdgfdfg", req.body)
        var userCollection = await UserCollections.find({ userAddress: req.body.userAddress, collectionType: req.body.NFTType }).then((data) => {
          console.log("getUserCollections Results", data)
          if (data) {
            res.json({ collections: data, Message: "success" })
          }
          else {
            res.json([])
          }
        })
    
      }
      catch (e) {
        console.log("setUserCollection Catch block Running")
      }
    }
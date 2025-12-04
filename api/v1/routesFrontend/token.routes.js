import express from 'express';
const router = express();

import * as TokenCtrl from '../controllersFrontend/token.controller';
import * as ActivityCtrl from '../controllersFrontend/activity.controller';

router.route('/count/get').get(TokenCtrl.CountGet);
router.route('/category/list').get(TokenCtrl.CategoryList);
router.route('/category/list1').post(TokenCtrl.CategoryList1);
router.route('/add/item/validation').post(TokenCtrl.AddItemValidation);
router.route('/add/item').post(TokenCtrl.AddItem);
router.route('/add/owner').post(TokenCtrl.AddOwner);
router.route('/like').post(TokenCtrl.Like);
router.route('/like/list').post(TokenCtrl.LikeList);
router.route('/price/change').post(TokenCtrl.TokenPriceChange);
router.route('/purchase/complete').post(TokenCtrl.PurchaseComplete);

router.route('/price/addprice').post(TokenCtrl.AddTotalPrice);

router.route('/collectibles/list/myitems').get(TokenCtrl.MyItems_CollectiblesList);
router.route('/collectibles/list/home').get(TokenCtrl.Home_CollectiblesList);
router.route('/collectibles/list/follow').get(TokenCtrl.Follow_CollectiblesList);
router.route('/tokenCounts').post(TokenCtrl.TokenCounts);

router.route('/History').get(TokenCtrl.History);



router.route('/bid/apply').post(TokenCtrl.BidApply);
router.route('/bid/accept').post(TokenCtrl.BidAccept);
router.route('/bid/cancel').post(TokenCtrl.BidCancel);
router.route('/collectibles/list/newHome').post(TokenCtrl.Home_New_CollectiblesList);
router.route('/test/activityUpdate').post(ActivityCtrl.activityUpdate);
router.route('/home/topCreatorsApi').get(TokenCtrl.topCreatorsApi); //get user,collection,creator calclation
router.route('/create/ipfsImageHashGet').post(TokenCtrl.ipfsImageHashGet);
router.route('/report/reportFunc').post(TokenCtrl.reportFunc);
router.route('/social/sociallinksfunction').get(TokenCtrl.sociallinksfunction);
router.route('/social/faqlists').get(TokenCtrl.faqlists);
router.route('/null_time_auction').post(TokenCtrl.null_time_auction);

router.route('/notifications').post(TokenCtrl.notifications);
router.route('/notificationStatusChange').post(TokenCtrl.notificationStatusChange);

router.route('/TokenImageCalls').post(TokenCtrl.TokenImageCalls);

router.route('/timeAuctionFunction').post(TokenCtrl.timeAuctionFunction);
router.route('/getSearchList/').post(TokenCtrl.getSearchList);
router.route('/ActivityCall').get(TokenCtrl.ActivityCall);

router.route('/use/getcmslistinhome').get(TokenCtrl.getcmslistinhome);
router.route('/ipfsmetadata').post(TokenCtrl.IpfsMetadata);

router.route('/burns/burnToken').post(TokenCtrl.burnToken);
router.route('/tranfer/complete').post(TokenCtrl.TransferComplete);


router.route('/test/wenlamboConvert').get(TokenCtrl.wenlamboConvert);


router.route('/findAndUpdataBalance').post(TokenCtrl.findAndUpdataBalance);
router.route('/getOtherNft').post(TokenCtrl.getNftFromMoralis);
router.route('/getCollections').post(TokenCtrl.getCollections);
router.route('/getImgFromURL').post(TokenCtrl.getImgFromURL);
router.route('/settokenCounts').post(TokenCtrl.setTokenDetails);

router.route('/getBuyerSeller').get(TokenCtrl.getBuyerSeller);

router.route('/updateusermeta').post(TokenCtrl.updatemeta);

//router.route('/tokenAddress').get(TokenCtrl.tokenAddress);

router.route('/InfopageRedirection').post(TokenCtrl.InfopageRedirection);

router.route('/AdminPriceChange').get(TokenCtrl.AdminPriceChange);

router.route('/sendMAIL').post(TokenCtrl.sendMailNode);
router.route('/subscriber').post(TokenCtrl.Subscriber);
router.route('/newsLetter').post(TokenCtrl.newsLetter);


router.route('/getUerAllCollection').post(TokenCtrl.getUerAllCollection);

router.route('/HomeGallary').post(TokenCtrl.HomeGallary);
router.route('/Hotcollections').get(TokenCtrl.Hotcollections);
router.route('/CollectionList').get(TokenCtrl.CollectionList);
router.route('/Explorecollection').get(TokenCtrl.Explorecollection);

router.route('/getAllNFTCounts').get(TokenCtrl.getAllNFTCounts);

export default router;
db.getCollection('usercollections').aggregate([
    {
      "$match": {
        "deleted":{ "$eq" : 1 } 
      }
    },
          {
      "$lookup": {
        "from": "activities",
        "let": {
          tc: "$collectionName",
        },
                  pipeline: [
          {
            "$match": {
              "$expr": {
                      "$and":
                        [{
                          "$eq": [
                            "$collections",
                            "$$tc"
                          ]
                        },
                        {
                          $or: [
                            { $eq: ["$action", "purchase"] },
                            { $eq: ["$action", "accept"] },
                          ]
                        }
                        ],
                         as: "activities_detail"
                    }
            }
          },
          
          {
              "$group": {
                "_id": null,
                  total: {
                  "$sum": {
                    "$add": [
                      {
                          "$cond": [{
                            "$eq": ["$activities_detail.currencySymbol", "XDC"]
                          }, { "$multiply": ["$activities_detail.tokenPrice", "$$xdc"] }, "0"]
                      }
                      ,
                      {
                      
                          "$cond": [{
                            "$eq": ["$activities_detail.currencySymbol", "BLKZ"]
                          }, { "$multiply": ["$activities_detail.tokenPrice", "$$blk"] }, "0"]
                        
                      }
                    ]
                  }


                }
             
              }
            },
      ],
          
         as: "collection",
   }
   },     
  ])
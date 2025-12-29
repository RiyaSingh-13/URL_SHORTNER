import {URL} from "../models.js/User.js";
import shortid from "shortid";


export const shortURL=  async (req,res)=>{
const longURL=req.body.longURL;
console.log(`longURL`,longURL);
const shortCode=shortid.generate();
const shortURL = `http://localhost:1000/${shortCode}`;
// save to database
const newURL=new URL({longURL,shortCode});
await newURL.save();
console.log("short url saved =",newURL);
//console.log("long url here=",longURL)


res.render("index.ejs",{shortURL:shortURL});
    // res.render("index.ejs",{shortURL:null});
}

export const getOriginalURL= async (req,res)=>{
  
    const shortCode=req.params.shortCode;

    const originalURL = await URL.findOne({shortCode:shortCode});

    if(!originalURL){
      res.json({message:"URL not found"});
    }
    else{
        res.redirect(originalURL.longURL);
    }
     
     res.json({originalURL});



}






























// export const getOriginalURL= async (req,res)=>{
//   const shortCode=req.params.shortCode;


//   // find in database
//   const longURL=await URL.findOne({shortCode:shortCode});

//  const OriginalURL = await URL.findOne({ shortCode: shortCode });

//   res.json({longURL:OriginalURL.longURL}); 
// }
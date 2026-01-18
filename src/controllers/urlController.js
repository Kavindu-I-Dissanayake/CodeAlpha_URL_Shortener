const {nanoid} = require("nanoid");
const validUrl= require("valid-url");
const Url = require("../models/Url.js");


exports.shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    
    
    if (!originalUrl) {
      return res.status(400).json({ message: "originalUrl is required" });
    }


    if (!validUrl.isUri(originalUrl)) {
      return res.status(400).json({ message: "Invalid URL format" });
    }

    const existing = await Url.findOne({ originalUrl });

    if (existing !==null) {
      return res.status(200).json({
        originalUrl:existing.originalUrl,
        shortCode: existing.shortCode,
        shortUrl:`${process.env.BASE_URL}/${existing.shortCode}`,
      } );
    }


    const shortCode = nanoid(7);

    const created= await Url.create({ originalUrl, shortCode });
    
    return res.status(201).json({
      originalUrl: created.originalUrl,
      shortCode: created.shortCode,
      shortUrl:`${process.env.BASE_URL}/${created.shortCode}`,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};



exports.redirectToOriginal = async (req,res)=>{
    try{
        const {shortCode} =req.params;

        const urlDoc = await Url.findOne({shortCode});

        if(!urlDoc){
            return res.status(404).json(
                {
                    message:"Short Url notFound"
                }
          )
        }

        return res.redirect(urlDoc.originalUrl);
    }
     catch (error){
        console.error(error)
      
        return res.status(500).json(
            {
                message:"Internal Server Error!"
            }
        ) 
      
     }
}

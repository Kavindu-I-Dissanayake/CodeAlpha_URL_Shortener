const {nanoid} = require("nanoid");
const validUrl= require("valid-url");
const Url = require("../models/Url.js");


exports.shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    // 1) Check input exists
    if (!originalUrl) {
      return res.status(400).json({ message: "originalUrl is required" });
    }

    // 2) Validate URL format
    if (!validUrl.isUri(originalUrl)) {
      return res.status(400).json({ message: "Invalid URL format" });
    }

    // 3) Find if this original URL already has a short code
    const existing = await Url.findOne({ originalUrl });

    // ✅ Only if existing is NOT null, we return it
    if (existing !== null) {
      return res.status(200).json({
        originalUrl: existing.originalUrl,
        shortCode: existing.shortCode,
        shortUrl: `${process.env.BASE_URL}/${existing.shortCode}`,
      });
    }

    // 4) Create new short code
    const shortCode = nanoid(7);

    // 5) Save to DB
    const created = await Url.create({ originalUrl, shortCode });

    // 6) Return newly created mapping
    return res.status(201).json({
      originalUrl: created.originalUrl,
      shortCode: created.shortCode,
      shortUrl: `${process.env.BASE_URL}/${created.shortCode}`,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};



exports.redirectToOriginal = async (req,res)=>{
    try{
        const {shortCode} = req.params;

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
    catch(error){
        console.error(error)
        return res.status(500).json(
            {
                message:"Internal Server Error!"
            }
        )
    }
}
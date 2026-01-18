const mongoose = require("mongoose");

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DataBase Connected Succesfully!");
    }
    catch{
        console.log("Database Connecting Failed!");
        process.exit(1);

    }
}
module.exports = connectDB;
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes.js");

const app = express();

app.use(express.json());

app.use("/",urlRoutes);




const startServer = async () =>{
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port,()=>console.log(`Server Running on port ${port}`));
};

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

startServer();
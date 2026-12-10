const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());


 mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("MongoDb is connected ");
    })
    .catch((err)=>{
        console.log("MongoDb Error",err.message);
    });

    app.listen(3000, ()=>{
        console.log("server is Running on port");
    });
 
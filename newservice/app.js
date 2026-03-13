const express = require("express");
const app = express()


app.get('/', (req, res)=>{
    for(let i=0;i<10000000000;i++){

    }
    res.send("hello world!");
});
app.listen(3001, ()=>{
    console.log("new-server is running on port : 3001")
});
const express = require("express");
const app = express()

const morgan = require("morgan");

app.use(morgan('dev'));

app.get('/', (req, res)=>{
    for(let i=0;i<10000000000;i++){

    }
    res.send("hello world!");
});

app.get('/stress-test', (req, res)=>{
    for(let i=0;i<10000000000;i++){

    }
    res.send("hello world!");
});

// app.listen(3000, ()=>{
//     console.log("server is running on port : 3000")
// });

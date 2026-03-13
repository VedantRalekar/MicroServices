// const express = require("express");
// const app = express()

// const morgan = require("morgan");

// app.use(morgan('dev'));


// app.get('/stress-test', (req, res)=>{
//     for(let i=0;i<10000000000;i++){

//     }
//     res.send("hello world!");
// });

// app.listen(3002, ()=>{
//     console.log("stress-server is running on port : 3002")
// });

const express = require('express');
const morgan = require('morgan');
const cluster = require('cluster');
const os = require('os');

const PORT = 3002;

if (cluster.isMaster) {
  const numCPUs = os.cpus().length;
  console.log(`Master ${process.pid} is running`);
  console.log(`Forking ${numCPUs} workers...`);

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Restart a worker if it dies
  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Forking a new one...`);
    cluster.fork();
  });

} else {
  // Workers share the same port
  const app = express();

  app.use(morgan('dev'));

  app.get('/stress-test', (req, res) => {
    // Simulate CPU work – keep it heavy but not infinite
    for (let i = 0; i < 1e8; i++) {
      // empty loop – adjust count as needed
    }
    res.send('Hello from worker ' + process.pid);
  });

  app.listen(PORT, () => {
    console.log(`Worker ${process.pid} started on port ${PORT}`);
  });
}
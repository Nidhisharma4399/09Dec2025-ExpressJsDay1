/*const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`I am Testing expressjs index.js on ${port}`)
})*/

const express = require('express');

// Helper function to create a server on a given port and route
function createServer(route, port) {
  const app = express();

  app.get(route, (req, res) => {
    res.send(`Response from route ${route} on port ${port}`);
  });

  app.listen(port, () => {
    console.log(`Server running for route ${route} on port ${port}`);
  });
}

// Create 7 servers
createServer('/', 3000);
createServer('/api1', 3001);
createServer('/api2', 3002);
createServer('/api3', 3003);
createServer('/api4', 3004);
createServer('/api5', 3005);
createServer('/api6', 3006);
createServer('/api7', 3007);
createServer('/api8', 3008);
createServer('/api9', 3009);
createServer('/api10', 3010);


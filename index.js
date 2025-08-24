//1. import json server
const jsonServer= require('json-server')

// 5.import cors 
const cors=require("cors")

//2. create server
const server= jsonServer.create() 

//3. setup a middle ware
const middleware=jsonServer.defaults()

//4. setup routes
const route =jsonServer.router("db.json")

//6. implementing use using the server
server.use(cors())
server.use(middleware)
server.use(route)

// 7.create a port
const PORT =process.env.PORT || 3000

// 8. start server
server.listen(PORT, (err) => {
    if (err) {
      console.error("Failed to start server:", err);
    } else {
      console.log(`Server running on port ${PORT}`);
    }
  });
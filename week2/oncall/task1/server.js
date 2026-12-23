const http = require("http");
const server = http.createServer((req,res)=>res.send('hello'));

server.listen(4000,()=>console.log("Server Started"));

process.on('SIGTERM',()=>{
	console.error('SIGTERM Received');
	process.exit(0);
});

process.on('SIGINT',()=>{
	console.error('SIGINT Received');
	process.exit(0);
});

const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! Welcome to my DevOps application.');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});

// Testing GitHub webhook
//running pipelin
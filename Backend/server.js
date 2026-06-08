const http = require('http');

const server = http.createServer((req, res) => {
  res.end('voila la  reponse')
});

server.listen(process.env.PORT || 3000);
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  console.log(`Incoming request: ${req.url}`);

  let filePath = '';

  switch (req.url) {
    case '/':
      filePath = path.join(__dirname, 'index.html');
      break;
    case '/about':
      filePath = path.join(__dirname, 'about.html');
      break;
    case '/contact':
      filePath = path.join(__dirname, 'contact.html');
      break;
    case '/style.css': // Bonus
      filePath = path.join(__dirname, 'style.css');
      res.setHeader('Content-Type', 'text/css');
      break;
    default:
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html');
      res.end('<h1>404 Not Found</h1>');
      return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.end('<h1>500 Internal Server Error</h1>');
    } else {
      if (req.url !== '/style.css') {
        res.setHeader('Content-Type', 'text/html');
      }
      res.end(data);
    }
  });
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});

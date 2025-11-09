// Import the HTTP module
const http = require('http');

// Create a web server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });

  if (req.url === '/') {
    res.write(`
      <html>
        <head>
          <title>Home Page</title>
          <style>
            body { font-family: Arial; text-align: center; background-color: #f2f2f2; padding-top: 50px; }
            h1 { color: #333; }
            button {
              background-color: #4CAF50;
              color: white;
              padding: 10px 20px;
              border: none;
              border-radius: 5px;
              margin: 10px;
              cursor: pointer;
              font-size: 16px;
            }
            button:hover {
              background-color: #45a049;
            }
          </style>
        </head>
        <body>
          <h1>Welcome to the Node.js Web Server</h1>
          <p>This is a demonstration of the Node.js HTTP module.</p>
          <button onclick="window.location.href='/about'">About Us</button>
          <button onclick="window.location.href='/contact'">Contact Us</button>
        </body>
      </html>
    `);
  } else if (req.url === '/about') {
    res.write(`
      <html>
        <head>
          <title>About Us</title>
        </head>
        <body style="font-family: Arial; text-align: center; background-color: #e8f4fa; padding-top: 50px;">
          <h1>About Us</h1>
          <p>This page provides information about our Node.js server project.</p>
          <button onclick="window.location.href='/'">Go Back Home</button>
        </body>
      </html>
    `);
  } else if (req.url === '/contact') {
    res.write(`
      <html>
        <head>
          <title>Contact Us</title>
        </head>
        <body style="font-family: Arial; text-align: center; background-color: #fff0e1; padding-top: 50px;">
          <h1>Contact Us</h1>
          <p>Email: example@email.com</p>
          <button onclick="window.location.href='/'">Go Back Home</button>
        </body>
      </html>
    `);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.write(`
      <html>
        <head><title>404 Not Found</title></head>
        <body style="text-align:center; padding-top:50px; font-family:Arial;">
          <h1>404 - Page Not Found</h1>
          <button onclick="window.location.href='/'">Back to Home</button>
        </body>
      </html>
    `);
  }

  res.end();
});

// Start the server
server.listen(3000, () => {
  console.log('Server is running at http://localhost:3000/');
});

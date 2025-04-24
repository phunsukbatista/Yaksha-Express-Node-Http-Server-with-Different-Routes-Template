var http = require('http');
var fs = require('fs');  // Import the File System module to read files

// Function to handle HTTP requests and responses
function requestHandler(req, res) {
  // // Set the default response header to 'text/plain' for general text responses
  // res.setHeader('Content-Type', 'text/plain');

  // // Handle different routes
  // if (req.url === '/') {
  //   res.statusCode = 200;
  //   res.end('Hello, this is a static response for homepage!');  // Another static response
  // } else if (req.url === '/current-time') {
  //   res.statusCode = 200;
  //   const currentTime = new Date().toLocaleString();  // Dynamic response (current time)
  //   res.end(`Current time is: ${currentTime}`);  // Return dynamic content
  // } else if (req.url === '/about') {
  //   res.statusCode = 200;
  //   res.setHeader('Content-Type', 'text/html');

  //   // Read and send the about.html file
  //   fs.readFile('./about.html', 'utf8', (err, data) => {
  //     if (err) {
  //       res.statusCode = 500;
  //       res.end('Error reading the about.html file');
  //     } else {
  //       res.end(data);  // Send the contents of about.html as the response
  //     }
  //   });
  // } else {
  //   res.statusCode = 404;
  //   res.end('Not Found');  // Return 404 for unknown routes
  // }
}

module.exports = requestHandler; // Export the request handler function

// tests/app.test.js

const request = require('supertest');
const http = require('http');
const requestHandler = require('../app');  // Import the app.js module that contains the request handler

// Create the HTTP server using the requestHandler from app.js
const server = http.createServer(requestHandler);

let appBoundaryTest = `AppController boundary test`;

describe('App Controller', () => {
    describe('boundary', () => {
        // Test for the homepage route ("/")
        it(`${appBoundaryTest} should return "Hello, this is a static response for homepage!"`, async () => {
            const response = await request(server).get('/');  // Send GET request to the root route
            expect(response.text).toBe('Hello, this is a static response for homepage!');  // Expect the response text
            expect(response.status).toBe(200);  // Expect the status code to be 200
        });

        // Test for the current-time route ("/current-time")
        it(`${appBoundaryTest} should return the current time dynamically`, async () => {
            const response = await request(server).get('/current-time');  // Send GET request to the /current-time route
            const currentTimeRegex = /Current time is: .+/;  // Regex to match the current time format
            expect(response.text).toMatch(currentTimeRegex);  // Expect the response to contain the dynamic time
            expect(response.status).toBe(200);  // Expect the status code to be 200
        });

        // Test for the about route ("/about") where we send the HTML file
        it(`${appBoundaryTest} should return an HTML file for /about route`, async () => {
            const response = await request(server).get('/about');  // Send GET request to the /about route
            expect(response.status).toBe(200);  // Expect the status code to be 200
            expect(response.header['content-type']).toBe('text/html');  // Check if the content type is HTML
            expect(response.text).toContain('<h1>About Page</h1>');  // Expect the HTML content to have the <h1> tag with "About Page"
        });

        // Test for an invalid route (404)
        it(`${appBoundaryTest} should return 404 for invalid routes`, async () => {
            const response = await request(server).get('/invalid-route');  // Send GET request to an invalid route
            expect(response.status).toBe(404);  // Expect the status code to be 404
            expect(response.text).toBe('Not Found');  // Expect the response text to be "Not Found"
        });
    });
});

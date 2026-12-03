URL Shortener

A simple URL Shortener built using Node.js and Express.js. It converts long URLs into short, easy-to-share links.

Features

- Generate unique 6-character short codes.
- Convert long URLs into short URLs.
- Redirect users to the original URL.
- Store shortened URLs.
- Track the number of clicks.
- View all generated short URLs.
- Handle invalid or missing short codes.

Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON for data storage

Project Structure

URL-SHORTENER/
│
├── node_modules/
├── links.json
├── package.json
├── package-lock.json
├── server.js
├── .gitignore
└── README.md

Installation and Setup

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

npm install

4. Start the server:

node server.js

5. Open your browser:

http://localhost:3000

API Endpoints

Method| Endpoint| Description
POST| "/api/links"| Create a short URL
GET| "/api/links"| View all shortened URLs
GET| "/:code"| Redirect to original URL

Create a Short URL

POST "/api/links"

Request body:

{
  "url": "https://www.youtube.com/"
}

View All URLs

GET "/api/links"

Redirect

Open a generated short URL:

http://localhost:3000/your-code

Testing

The API can be tested using Thunder Client or Postman.

Author

Developed as a URL Shortener project using Node.js and Express.js.

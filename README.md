# URL Shortener

A URL Shortener backend built using Node.js and Express.js. It converts long URLs into short, shareable links and supports link management, redirection, and click tracking.

## Features

- Generate unique 6-character short codes.
- Create short URLs from long URLs.
- Support custom aliases for short links.
- Redirect users to the original URL.
- View all shortened URLs.
- Update existing shortened URLs.
- Delete shortened URLs.
- Track the number of clicks on each link.
- Store URL details in a JSON file.
- Validate URLs and handle invalid requests.
- Prevent duplicate custom aliases.
- Log incoming HTTP requests, response status codes, and response times.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON file storage

## Project Structure

```text
URL-SHORTENER/
│
├── node_modules/
├── routes/
│   └── links.js
├── links-data.js
├── links.json
├── package.json
├── package-lock.json
├── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. The server runs at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/links` | Create a short URL |
| GET | `/api/links` | View all shortened URLs |
| GET | `/api/links/:code` | Get a link by its code |
| PUT | `/api/links/:code` | Update an existing link |
| DELETE | `/api/links/:code` | Delete a shortened link |
| GET | `/:code` | Redirect to the original URL |

## Create a Short URL

**POST** `/api/links`

Request body:

```json
{
  "url": "https://www.google.com"
}
```

You can also provide a custom alias:

```json
{
  "url": "https://www.google.com",
  "alias": "my-google"
}
```

## View All URLs

**GET** `/api/links`

Returns the list of shortened URLs and their details.

## Update a Short URL

**PUT** `/api/links/:code`

Example request body:

```json
{
  "url": "https://www.youtube.com/"
}
```

## Delete a Short URL

**DELETE** `/api/links/:code`

Deletes the selected shortened URL.

## Redirect

Open a generated short URL in your browser:

```text
http://localhost:3000/your-code
```

The user will be redirected to the original URL.

## Request Logging

The application includes logging middleware that records:

- HTTP request method
- Requested endpoint
- Response status code
- Response time in milliseconds

## Testing

The API can be tested using PowerShell, Thunder Client, or Postman.

## Author

Developed as a backend URL Shortener project using Node.js and Express.js.

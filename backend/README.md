# URL Shortener Backend

A Node.js and Express backend for creating authenticated short URLs. The API supports user signup/login, JWT-based authentication, refresh-token cookies, URL creation, URL listing, and redirecting a short code to its original URL.

## Tech Stack

- Node.js
- Express
- PostgreSQL
- JWT authentication
- bcrypt password hashing
- cookie-parser
- nanoid short-code generation

## Project Structure

```text
backend/
|-- config/
|   `-- db.js
|-- controllers/
|   |-- urlController.js
|   `-- user.controller.js
|-- middleware/
|   |-- auth.midlleware.js
|   `-- errorHandler.js
|-- models/
|   |-- urlModel.js
|   `-- user.model.js
|-- routes/
|   |-- urlRoutes.js
|   `-- user.routes.js
|-- services/
|   |-- urlService.js
|   `-- user.service.js
|-- utils/
|   |-- asyncHandler.js
|   `-- jwt.js
|-- index.js
|-- package.json
`-- README.md
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend root:

```env
PORT=5000
DATABASE_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_database_password
DB_NAME=url_shortener
BASE_URL=http://localhost:5000
ACCESS_SECRET=your_access_token_secret
REFRESH_SECRET=your_refresh_token_secret
```

### 3. Create the PostgreSQL Tables

The project does not currently include migrations. Based on the queries used by the application, the database needs `users` and `urls` tables similar to this:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  refresh_token TEXT,
  created_at timestamp default current_timestamp
);

CREATE TABLE urls (
  id SERIAL PRIMARY KEY,
  original_url TEXT NOT NULL,
  short_code VARCHAR(20) UNIQUE NOT NULL,
  created_at timestamp default current_timestamp,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
);
```

### 4. Start the Server

There is no dedicated `start` script yet, so run:

```bash
node index.js
```

The server runs on `http://localhost:5000` by default.

## API Endpoints

### Auth

#### Sign Up

```http
POST /auth/signup
Content-Type: application/json
```

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Successful response:

```json
{
  "message": "User created successfully!",
  "newUser": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

#### Login

```http
POST /auth/login
Content-Type: application/json
```

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Successful response:

```json
{
  "access_token": "jwt_access_token"
}
```

The refresh token is stored in an HTTP-only cookie named `refresh_token`.

#### Refresh Access Token

```http
POST /auth/refresh
Cookie: refresh_token=your_refresh_token
```

Successful response:

```json
{
  "access_token": "new_jwt_access_token"
}
```

#### Logout

```http
POST /auth/logout
Cookie: refresh_token=your_refresh_token
```

Successful response:

```http
204 No Content
```

### URLs

All URL routes currently require an access token in the `Authorization` header:

```http
Authorization: Bearer your_access_token
```

#### Create Short URL

```http
POST /urls
Content-Type: application/json
Authorization: Bearer your_access_token
```

```json
{
  "original_url": "https://example.com/a/very/long/url"
}
```

Successful response:

```json
{
  "id": 1,
  "original_url": "https://example.com/a/very/long/url",
  "short_code": "abc123",
  "user_id": 1,
  "short_url": "http://localhost:5000/abc123"
}
```

#### Get Current User URLs

```http
GET /urls
Authorization: Bearer your_access_token
```

Successful response:

```json
{
  "message": "Urls fetched successfully",
  "urls": []
}
```

#### Get All URLs

```http
GET /admin/urls
Authorization: Bearer your_access_token
```

Successful response:

```json
{
  "message": "Urls fetched successfully",
  "urls": []
}
```

Note: this route is named `/admin/urls`, but the current middleware only checks that a user is authenticated. It does not check for an admin role.

#### Redirect Short URL

```http
GET /:code
Authorization: Bearer your_access_token
```

Example:

```http
GET /abc123
Authorization: Bearer your_access_token
```

If the short code exists, the server redirects to the stored `original_url`.

## Authentication Flow

1. Create an account with `POST /auth/signup`.
2. Log in with `POST /auth/login`.
3. Use the returned `access_token` in the `Authorization` header for protected routes.
4. Use `POST /auth/refresh` when the access token expires.
5. Use `POST /auth/logout` to clear the stored refresh token.

## Error Format

Errors are handled by the global error middleware and returned in this format:

```json
{
  "success": false,
  "message": "Error message"
}
```

## Notes

- Access tokens expire after 15 minutes.
- Refresh tokens expire after 7 days.
- Passwords are hashed with bcrypt before being stored.
- Short codes are generated with `nanoid(6)`.
- Redirects currently require authentication because `GET /:code` uses the authentication middleware.
- There are no automated tests configured yet. The default `npm test` script exits with an error placeholder.

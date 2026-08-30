# User API Service

Welcome to User API Service documentation.

## Authentication
All requests require a valid Bearer token in the `Authorization` header.

## Endpoints

### GET /api/users
Retrieves a list of active users.

**Response (200 OK):**
```json
[
  {
    "id": "usr_123",
    "name": "Alice Smith",
    "email": "alice@example.com"
  }
]
```

### POST /api/users
Creates a new user profile.

**Request Body:**
```json
{
  "name": "Bob",
  "email": "bob@example.com"
}
```

**Response (201 Created):**
```json
{
  "id": "usr_124",
  "name": "Bob",
  "email": "bob@example.com"
}
```

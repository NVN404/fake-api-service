### GET /api/users
**Summary**: Retrieves user records.

**Description**: Fetches a list of users or user details based on query parameters.

**Authentication**: Required

#### Parameters
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| limit | integer | No | Maximum number of users to return |
| page | integer | No | Page number for pagination |

#### Responses
| Status Code | Description |
| --- | --- |
| 200 | Successfully retrieved users |
| 400 | Bad Request - Invalid parameters |
| 404 | User(s) not found |
| 500 | Internal server error |

#### Example Request
bash
curl -X GET https://api.example.com/api/users \
  -H "Authorization: Bearer <token>"


---

### POST /api/users
**Summary**: Creates a new user.

**Description**: Provisions a new user account with the provided payload details.

**Authentication**: Required

#### Request Body
| Name | Type | Required | Description |
| --- | --- | --- | --- |
| name | string | Yes | Full name of the user |
| email | string | Yes | Email address of the user |

#### Responses
| Status Code | Description |
| --- | --- |
| 200 | User created successfully |
| 400 | Bad Request - Invalid request body |
| 404 | Resource not found |
| 500 | Internal server error |

#### Example Request
bash
curl -X POST https://api.example.com/api/users \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "email": "jane@example.com"}'


# API Testing Guide for Postman

## Base URL
```
http://localhost:3000
```

---

## 1. Health Check

### GET /health
**URL:** `http://localhost:3000/health`

**Method:** `GET`

**Headers:** None required

**Body:** None

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-03T10:30:00.000Z"
}
```

**Status Code:** `200 OK`

---

## 2. User Signup

### POST /auth/signup
**URL:** `http://localhost:3000/auth/signup`

**Method:** `POST`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Expected Response (Success):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "670a1b2c3d4e5f6g7h8i9j0k",
    "email": "user@example.com",
    "created_at": "2025-11-03T10:30:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Status Code:** `201 Created`

**Error Response (Email already exists):**
```json
{
  "error": "User with this email already exists"
}
```

**Status Code:** `409 Conflict`

**Error Response (Validation error):**
```json
{
  "error": "Validation error",
  "details": [
    {
      "code": "invalid_type",
      "expected": "string",
      "received": "undefined",
      "path": ["email"],
      "message": "Required"
    }
  ]
}
```

**Status Code:** `400 Bad Request`

---

## 3. User Login

### POST /auth/login
**URL:** `http://localhost:3000/auth/login`

**Method:** `POST`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Expected Response (Success):**
```json
{
  "message": "Login successful",
  "user": {
    "id": "670a1b2c3d4e5f6g7h8i9j0k",
    "email": "user@example.com",
    "created_at": "2025-11-03T10:30:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Status Code:** `200 OK`

**Error Response (Invalid credentials):**
```json
{
  "error": "Invalid email or password"
}
```

**Status Code:** `401 Unauthorized`

**Error Response (Validation error):**
```json
{
  "error": "Validation error",
  "details": [
    {
      "code": "invalid_type",
      "expected": "string",
      "received": "undefined",
      "path": ["email"],
      "message": "Required"
    }
  ]
}
```

**Status Code:** `400 Bad Request`

---

## 4. Create Generation (Protected Route)

### POST /generations
**URL:** `http://localhost:3000/generations`

**Method:** `POST`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Important:** Replace `YOUR_JWT_TOKEN_HERE` with the token you received from login/signup.

**Body (JSON) - Option 1: With imageUpload (Optional):**
```json
{
  "prompt": "A beautiful sunset over mountains",
  "style": "realistic",
  "imageUpload": "https://example.com/image.jpg"
}
```

**Body (JSON) - Option 2: Without imageUpload:**
```json
{
  "prompt": "A beautiful sunset over mountains",
  "style": "realistic"
}
```

**Available Styles:**
- `realistic`
- `artistic`
- `cartoon`
- `abstract`
- `vintage`

**Expected Response (Success):**
```json
{
  "id": "670a1b2c3d4e5f6g7h8i9j0k",
  "imageUrl": "https://example.com/generated-images/abc123.png",
  "prompt": "A beautiful sunset over mountains",
  "style": "realistic",
  "createdAt": "2025-11-03T10:30:00.000Z",
  "status": "completed"
}
```

**Status Code:** `201 Created`

**Expected Response (Model Overloaded - 20% chance):**
```json
{
  "message": "Model overloaded"
}
```

**Status Code:** `503 Service Unavailable`

**Error Response (No token):**
```json
{
  "error": "Access token required"
}
```

**Status Code:** `401 Unauthorized`

**Error Response (Invalid token):**
```json
{
  "error": "Invalid or expired token"
}
```

**Status Code:** `403 Forbidden`

**Error Response (Validation error):**
```json
{
  "error": "Validation error",
  "details": [
    {
      "code": "too_small",
      "minimum": 1,
      "type": "string",
      "inclusive": true,
      "exact": false,
      "message": "Prompt is required",
      "path": ["prompt"]
    }
  ]
}
```

**Status Code:** `400 Bad Request`

---

## 5. Get User's Generations (Protected Route)

### GET /generations
**URL:** `http://localhost:3000/generations?limit=5`

**Method:** `GET`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Query Parameters:**
- `limit` (optional): Number of generations to return (default: 5, max: 100)
  - Example: `?limit=10`
  - Example: `?limit=20`

**Expected Response (Success):**
```json
{
  "generations": [
    {
      "id": "670a1b2c3d4e5f6g7h8i9j0k",
      "imageUrl": "https://example.com/generated-images/abc123.png",
      "prompt": "A beautiful sunset over mountains",
      "style": "realistic",
      "createdAt": "2025-11-03T10:30:00.000Z",
      "status": "completed"
    },
    {
      "id": "670a1b2c3d4e5f6g7h8i9j0l",
      "imageUrl": "https://example.com/generated-images/def456.png",
      "prompt": "A cat wearing a hat",
      "style": "cartoon",
      "createdAt": "2025-11-03T09:30:00.000Z",
      "status": "completed"
    }
  ],
  "count": 2
}
```

**Status Code:** `200 OK`

**Expected Response (Empty):**
```json
{
  "generations": [],
  "count": 0
}
```

**Status Code:** `200 OK`

**Error Response (No token):**
```json
{
  "error": "Access token required"
}
```

**Status Code:** `401 Unauthorized`

**Error Response (Invalid token):**
```json
{
  "error": "Invalid or expired token"
}
```

**Status Code:** `403 Forbidden`

---

## Postman Collection Setup

### Step 1: Create Environment Variables

In Postman, create a new environment with these variables:

- **base_url**: `http://localhost:3000`
- **token**: (leave empty, will be set after login)

### Step 2: Test Flow

1. **Health Check**
   - `GET {{base_url}}/health`
   - Verify server is running

2. **Signup**
   - `POST {{base_url}}/auth/signup`
   - Copy the `token` from response
   - Set it as `{{token}}` in environment

3. **Login** (if you already have an account)
   - `POST {{base_url}}/auth/login`
   - Copy the `token` from response
   - Update `{{token}}` in environment

4. **Create Generation**
   - `POST {{base_url}}/generations`
   - Header: `Authorization: Bearer {{token}}`
   - Try multiple times - 20% chance of "Model overloaded"

5. **Get Generations**
   - `GET {{base_url}}/generations?limit=5`
   - Header: `Authorization: Bearer {{token}}`

### Step 3: Authorization Header Template

For protected routes, use this header:
```
Authorization: Bearer {{token}}
```

---

## Complete Postman Collection JSON

Save this as `Generations_API.postman_collection.json`:

```json
{
  "info": {
    "name": "Generations API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:3000"
    },
    {
      "key": "token",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/health",
          "host": ["{{base_url}}"],
          "path": ["health"]
        }
      }
    },
    {
      "name": "Auth",
      "item": [
        {
          "name": "Signup",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"user@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/auth/signup",
              "host": ["{{base_url}}"],
              "path": ["auth", "signup"]
            }
          },
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "if (pm.response.code === 201) {",
                  "    var jsonData = pm.response.json();",
                  "    pm.environment.set('token', jsonData.token);",
                  "}"
                ]
              }
            }
          ]
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"user@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/auth/login",
              "host": ["{{base_url}}"],
              "path": ["auth", "login"]
            }
          },
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "if (pm.response.code === 200) {",
                  "    var jsonData = pm.response.json();",
                  "    pm.environment.set('token', jsonData.token);",
                  "}"
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "name": "Generations",
      "item": [
        {
          "name": "Create Generation",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              },
              {
                "key": "Authorization",
                "value": "Bearer {{token}}"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"prompt\": \"A beautiful sunset over mountains\",\n  \"style\": \"realistic\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/generations",
              "host": ["{{base_url}}"],
              "path": ["generations"]
            }
          }
        },
        {
          "name": "Get Generations",
          "request": {
            "method": "GET",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{token}}"
              }
            ],
            "url": {
              "raw": "{{base_url}}/generations?limit=5",
              "host": ["{{base_url}}"],
              "path": ["generations"],
              "query": [
                {
                  "key": "limit",
                  "value": "5"
                }
              ]
            }
          }
        }
      ]
    }
  ]
}
```

---

## Testing Tips

1. **Save Token Automatically**: Use the Postman collection above - it automatically saves the token after login/signup.

2. **Test Model Overloaded**: Try creating a generation multiple times - you'll eventually get the "Model overloaded" response (20% chance).

3. **Test Error Cases**:
   - Try creating a generation without a token
   - Try with an expired/invalid token
   - Try with invalid request body

4. **Test Validation**:
   - Signup with invalid email format
   - Signup with password less than 6 characters
   - Create generation without prompt

---

## Quick Reference

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | /health | No | Health check |
| POST | /auth/signup | No | Create new user |
| POST | /auth/login | No | Login user |
| POST | /generations | Yes | Create generation |
| GET | /generations?limit=5 | Yes | Get user's generations |

---

**Happy Testing! 🚀**


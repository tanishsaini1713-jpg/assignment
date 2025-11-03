# Quick Start - Postman Testing

## Step-by-Step Guide

### 1. Health Check (Test if server is running)

**Request:**
```
GET http://localhost:3000/health
```

**Expected:** `200 OK` with `{"status": "ok", ...}`

---

### 2. Create Account

**Request:**
```
POST http://localhost:3000/auth/signup
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**Expected:** `201 Created` with token
**Copy the `token` value from the response!**

---

### 3. Create Generation (Use token from step 2)

**Request:**
```
POST http://localhost:3000/generations
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN_FROM_STEP_2

{
  "prompt": "A beautiful sunset",
  "style": "realistic"
}
```

**Expected:** `201 Created` with generation data
**Note:** 20% chance of getting `503` with "Model overloaded" - this is normal!

---

### 4. Get Your Generations

**Request:**
```
GET http://localhost:3000/generations?limit=5
Authorization: Bearer YOUR_TOKEN_FROM_STEP_2
```

**Expected:** `200 OK` with list of your generations

---

## Quick Copy-Paste Examples

### Signup Request
```
POST http://localhost:3000/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Login Request
```
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Create Generation Request
```
POST http://localhost:3000/generations
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "prompt": "A cat wearing sunglasses",
  "style": "cartoon"
}
```

### Get Generations Request
```
GET http://localhost:3000/generations?limit=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Common Styles for Generation
- `realistic`
- `artistic`
- `cartoon`
- `abstract`
- `vintage`

---

## Important Notes

1. **Token Expiry**: Tokens expire after 7 days
2. **Model Overloaded**: 20% chance - just retry!
3. **Generation Delay**: Takes 1-2 seconds to process
4. **Token Required**: All `/generations` endpoints need `Authorization: Bearer TOKEN` header


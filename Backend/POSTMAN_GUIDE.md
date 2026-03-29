# Postman API Testing Guide

## 🔧 Setup

1. **Base URL**: `http://localhost:5000`
2. **Content-Type**: `application/json` (Important!)

## 📝 Register User

### Request
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/auth/register`
- **Headers**:
  ```
  Content-Type: application/json
  ```
- **Body** (raw JSON):
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "STUDENT",
    "department": "Computer Science"
  }
  ```

### ✅ Valid Request Example
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### ❌ Common Mistakes

1. **Missing Content-Type header**
   - ❌ Wrong: No header or `text/plain`
   - ✅ Correct: `Content-Type: application/json`

2. **Wrong body format**
   - ❌ Wrong: `x-www-form-urlencoded` or `form-data`
   - ✅ Correct: `raw` → `JSON`

3. **Empty or missing fields**
   - ❌ Wrong: `"name": ""` or missing `name` field
   - ✅ Correct: `"name": "John Doe"`

4. **Invalid email format**
   - ❌ Wrong: `"email": "notanemail"`
   - ✅ Correct: `"email": "john@example.com"`

5. **Password too short**
   - ❌ Wrong: `"password": "12345"` (less than 6 characters)
   - ✅ Correct: `"password": "password123"` (6+ characters)

## 🔐 Login User

### Request
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/auth/login`
- **Headers**:
  ```
  Content-Type: application/json
  ```
- **Body** (raw JSON):
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

## 📋 Postman Steps

1. **Create New Request**
   - Click "New" → "HTTP Request"
   - Name it "Register User"

2. **Set Method & URL**
   - Method: `POST`
   - URL: `http://localhost:5000/api/auth/register`

3. **Set Headers**
   - Go to "Headers" tab
   - Add: `Content-Type` = `application/json`

4. **Set Body**
   - Go to "Body" tab
   - Select **"raw"**
   - Select **"JSON"** from dropdown (important!)
   - Paste your JSON:
     ```json
     {
       "name": "John Doe",
       "email": "john@example.com",
       "password": "password123"
     }
     ```

5. **Send Request**
   - Click "Send"
   - Check response

## ✅ Expected Success Response

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "STUDENT",
      "department": "Computer Science"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

## ❌ Error Response (If validation fails)

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "type": "field",
      "msg": "Name is required",
      "path": "name",
      "location": "body"
    }
  ]
}
```

## 🔍 Troubleshooting

### Issue: "Validation failed" errors
**Solution**: 
- Check that you're using `raw` → `JSON` in Body tab
- Verify `Content-Type: application/json` header is set
- Ensure all required fields are present and not empty

### Issue: "Route not found"
**Solution**: 
- Verify server is running on port 5000
- Check URL is correct: `http://localhost:5000/api/auth/register`
- Ensure routes are properly mounted in `app.js`

### Issue: "Cannot POST /api/auth/register"
**Solution**: 
- Restart the server: `npm start`
- Check that `auth.routes.js` is imported in `app.js`

## 📸 Postman Screenshot Checklist

When testing, ensure:
- [ ] Method is `POST`
- [ ] URL is correct
- [ ] Headers tab has `Content-Type: application/json`
- [ ] Body tab is set to `raw`
- [ ] Body format is `JSON` (dropdown)
- [ ] JSON is valid (no syntax errors)
- [ ] All required fields are present

---

**Tip**: Save your requests in a Postman Collection for easy reuse!


# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd Backend
npm install
```

### Step 2: Start MongoDB
Make sure MongoDB is running on your system:
- **Windows**: `net start MongoDB` (if installed as service)
- **Mac/Linux**: `mongod` or `brew services start mongodb-community`

### Step 3: Start the Server
```bash
npm start
```

The server will start on `http://localhost:5000`

## ✅ Verify Installation

1. **Health Check:**
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-12-30T..."
}
```

2. **Register a Test User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'
```

3. **Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

Save the `token` from the login response for authenticated requests.

## 📝 Common Issues

### MongoDB Connection Error
- **Issue**: "MongoDB connection failed"
- **Solution**: Ensure MongoDB is running and `MONGO_URI` in `.env` is correct

### Port Already in Use
- **Issue**: "Port 5000 already in use"
- **Solution**: Change `PORT` in `.env` to a different port (e.g., 5001)

### JWT Secret Missing
- **Issue**: Authentication errors
- **Solution**: Ensure `JWT_SECRET` is set in `.env` file

## 🎯 Next Steps

1. Create users with different roles (STUDENT, HOD, ADMIN)
2. Create certificate requests as a STUDENT
3. Approve/reject certificates as HOD or ADMIN
4. Test the API with Postman or your frontend

For detailed API documentation, see [README.md](./README.md)


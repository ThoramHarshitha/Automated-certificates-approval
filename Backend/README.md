# Automated Certificates Approval - Backend API

A robust Node.js/Express backend API for managing certificate approval workflows with role-based access control.

## 🚀 Features

- **User Authentication**: JWT-based authentication system
- **Role-Based Access Control**: Three roles (STUDENT, HOD, ADMIN)
- **Certificate Management**: Full CRUD operations for certificates
- **Approval Workflow**: HOD and ADMIN can approve/reject certificates
- **Input Validation**: Comprehensive validation using express-validator
- **Error Handling**: Centralized error handling with proper status codes
- **Security**: Password hashing with bcrypt, JWT tokens

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/automated_certificates_db
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRE=7d
```

3. Start MongoDB (if using local):
```bash
# Windows
net start MongoDB

# Mac/Linux
mongod
```

4. Start the server:
```bash
npm start
```

The server will run on `http://localhost:5000`

## 📁 Project Structure

```
Backend/
├── src/
│   ├── config/
│   │   ├── db.js          # MongoDB connection
│   │   └── index.js       # Configuration settings
│   ├── controllers/
│   │   ├── authController.js       # Authentication logic
│   │   └── certificateController.js # Certificate operations
│   ├── middleware/
│   │   ├── auth.js        # JWT authentication
│   │   ├── authorize.js   # Role-based authorization
│   │   └── validation.js   # Input validation rules
│   ├── models/
│   │   ├── User.js        # User schema
│   │   └── Certificate.js # Certificate schema
│   ├── routes/
│   │   ├── authRoutes.js  # Authentication routes
│   │   └── certificateRoutes.js # Certificate routes
│   ├── app.js            # Express app configuration
│   └── server.js         # Server entry point
├── .env                  # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication Routes

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "STUDENT",  // Optional: STUDENT, HOD, ADMIN
  "department": "Computer Science"  // Optional
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Certificate Routes

#### Create Certificate (STUDENT only)
```http
POST /api/certificates
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Python Programming Certificate",
  "description": "Completed Python course",
  "certificateType": "COMPLETION",  // ACHIEVEMENT, PARTICIPATION, COMPLETION, AWARD, OTHER
  "fileUrl": "https://example.com/certificate.pdf"  // Optional
}
```

#### Get All Certificates
```http
GET /api/certificates
Authorization: Bearer <token>

# Query Parameters (optional):
# ?status=PENDING|APPROVED|REJECTED
# ?department=Computer Science
# ?studentId=<user_id>
```

#### Get Single Certificate
```http
GET /api/certificates/:id
Authorization: Bearer <token>
```

#### Approve Certificate (HOD, ADMIN)
```http
PUT /api/certificates/:id/approve
Authorization: Bearer <token>
```

#### Reject Certificate (HOD, ADMIN)
```http
PUT /api/certificates/:id/reject
Authorization: Bearer <token>
Content-Type: application/json

{
  "rejectionReason": "Incomplete information"  // Optional
}
```

#### Delete Certificate
```http
DELETE /api/certificates/:id
Authorization: Bearer <token>
```

## 🔐 User Roles & Permissions

### STUDENT
- Register and login
- Create certificate requests
- View own certificates
- Delete own pending certificates

### HOD (Head of Department)
- All STUDENT permissions
- View certificates from their department
- Approve/reject certificates from their department

### ADMIN
- All permissions
- View all certificates (any department)
- Approve/reject any certificate
- Delete any certificate

## 📊 Certificate Status Flow

```
PENDING → APPROVED (by HOD/ADMIN)
       ↓
    REJECTED (by HOD/ADMIN)
```

## 🛡️ Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT tokens with expiration
- Input validation on all endpoints
- Role-based access control
- MongoDB injection protection (Mongoose)
- CORS enabled for frontend communication

## 📝 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [...]  // For validation errors
}
```

## 🧪 Testing the API

### Using cURL

1. **Register a user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

2. **Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

3. **Create certificate (use token from login):**
```bash
curl -X POST http://localhost:5000/api/certificates \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"Test Certificate","certificateType":"ACHIEVEMENT"}'
```

## 🐛 Error Handling

The API uses centralized error handling:

- **400**: Bad Request (validation errors)
- **401**: Unauthorized (authentication required)
- **403**: Forbidden (insufficient permissions)
- **404**: Not Found (resource doesn't exist)
- **500**: Internal Server Error

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGO_URI` | MongoDB connection string | - |
| `NODE_ENV` | Environment (development/production) | development |
| `JWT_SECRET` | Secret key for JWT tokens | - |
| `JWT_EXPIRE` | JWT token expiration | 7d |

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **express-validator**: Input validation
- **cors**: Cross-origin resource sharing
- **morgan**: HTTP request logger
- **dotenv**: Environment variables

## 🚀 Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong, random string
2. Set `NODE_ENV=production`
3. Use MongoDB Atlas or secure MongoDB instance
4. Enable HTTPS
5. Set up proper CORS origins
6. Add rate limiting
7. Set up logging service
8. Configure error monitoring (e.g., Sentry)

## 📄 License

ISC

## 👨‍💻 Development

For development, the server runs with:
- Morgan logging enabled
- Detailed error messages
- CORS enabled for all origins

---

**Built with ❤️ using Node.js, Express, and MongoDB**


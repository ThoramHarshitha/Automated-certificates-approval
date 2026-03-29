# Backend Structure Explanation

This document explains the purpose and use of each directory and file in the backend structure.

## 📁 Directory Structure

```
backend/
└── src/
    ├── config/          # Configuration files
    ├── models/          # Database models/schemas
    ├── routes/          # API route definitions
    ├── controllers/     # Business logic handlers
    ├── middleware/      # Custom middleware functions
    ├── app.js          # Express application setup
    └── server.js       # Server entry point
```

---

## 📄 File Explanations

### 1. **server.js** - Server Entry Point
**Purpose:** This is the main entry point that starts your server.

**What it does:**
- Imports the Express app from `app.js`
- Imports configuration settings
- Starts the HTTP server on a specified port
- Logs when the server is running

**When to use:** Run this file to start your backend server (e.g., `node src/server.js`)

---

### 2. **app.js** - Express Application Setup
**Purpose:** Configures the Express application with all middleware and routes.

**What it does:**
- Creates the Express app instance
- Sets up middleware (CORS, logging, JSON parsing)
- Defines where routes will be mounted
- Handles errors globally
- Handles 404 (not found) routes

**Key Components:**
- **CORS (Cross-Origin Resource Sharing):** Allows frontend to communicate with backend
- **Morgan:** Logs HTTP requests for debugging
- **express.json():** Parses JSON request bodies
- **express.urlencoded():** Parses form data
- **Error Handler:** Catches and formats errors
- **404 Handler:** Returns error for undefined routes

**When to use:** This file is imported by `server.js` - you'll add routes here later.

---

### 3. **config/** - Configuration Files
**Purpose:** Centralizes all configuration settings.

**What it contains:**
- Environment variables (port, database URLs, API keys)
- Application settings (environment mode, timeouts, etc.)
- Third-party service configurations

**Example uses:**
- Database connection strings
- JWT secret keys
- Email service credentials
- File upload settings

**When to use:** Import config in any file that needs settings (e.g., `const config = require('./config')`)

---

### 4. **models/** - Database Models
**Purpose:** Defines data structures and database schemas.

**What it contains:**
- Database models (User, Certificate, etc.)
- Schema definitions
- Data validation rules
- Model relationships

**Example files you'll create:**
- `User.js` - User model with fields like name, email, password
- `Certificate.js` - Certificate model with fields like title, status, date

**When to use:** Import models in controllers to interact with the database.

---

### 5. **routes/** - API Route Definitions
**Purpose:** Defines the API endpoints (URLs) your backend will respond to.

**What it contains:**
- Route definitions (e.g., `/api/users`, `/api/certificates`)
- Links routes to controller functions
- Route-specific middleware (authentication, validation)

**Example files you'll create:**
- `userRoutes.js` - Routes like GET `/api/users`, POST `/api/users`
- `certificateRoutes.js` - Routes like GET `/api/certificates`, POST `/api/certificates/approve`

**When to use:** Import routes in `app.js` to mount them on the Express app.

**Example structure:**
```javascript
// routes/certificateRoutes.js
router.get('/', certificateController.getAll);
router.post('/', certificateController.create);
router.put('/:id/approve', certificateController.approve);
```

---

### 6. **controllers/** - Business Logic Handlers
**Purpose:** Contains the actual logic that handles requests and responses.

**What it contains:**
- Functions that process requests
- Database operations (using models)
- Data validation and transformation
- Response formatting

**Example files you'll create:**
- `userController.js` - Functions like `getAllUsers()`, `createUser()`, `loginUser()`
- `certificateController.js` - Functions like `getAllCertificates()`, `approveCertificate()`

**When to use:** Controllers are called by routes to handle specific requests.

**Example structure:**
```javascript
// controllers/certificateController.js
exports.getAll = async (req, res) => {
  // Logic to fetch all certificates
  const certificates = await Certificate.find();
  res.json(certificates);
};
```

---

### 7. **middleware/** - Custom Middleware Functions
**Purpose:** Reusable functions that run between receiving a request and sending a response.

**What it contains:**
- Authentication middleware (verify JWT tokens)
- Authorization middleware (check user permissions)
- Validation middleware (validate request data)
- Logging middleware
- Error handling middleware

**Example files you'll create:**
- `auth.js` - Verify if user is logged in
- `validate.js` - Validate request data before processing
- `authorize.js` - Check if user has permission to access resource

**When to use:** Add middleware to routes or app.js to run before controllers.

**Example structure:**
```javascript
// middleware/auth.js
module.exports = (req, res, next) => {
  // Check if user is authenticated
  if (req.headers.authorization) {
    next(); // Continue to next middleware/controller
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
};
```

---

## 🔄 How They Work Together

### Request Flow:
```
1. Client sends request → 
2. server.js starts server → 
3. app.js receives request → 
4. Middleware processes request (auth, validation) → 
5. Routes match URL to controller → 
6. Controller uses Models to interact with database → 
7. Controller sends response back → 
8. Client receives response
```

### Example: Approving a Certificate

1. **Route** (`routes/certificateRoutes.js`):
   ```javascript
   router.put('/:id/approve', auth, certificateController.approve);
   ```

2. **Middleware** (`middleware/auth.js`):
   - Checks if user is authenticated
   - If yes, continues; if no, returns 401 error

3. **Controller** (`controllers/certificateController.js`):
   ```javascript
   exports.approve = async (req, res) => {
     const certificate = await Certificate.findById(req.params.id);
     certificate.status = 'approved';
     await certificate.save();
     res.json(certificate);
   };
   ```

4. **Model** (`models/Certificate.js`):
   - Defines the Certificate schema with fields like `status`, `title`, etc.

---

## 📝 Next Steps

1. **Set up database connection** in `config/database.js`
2. **Create models** in `models/` for your data (User, Certificate, etc.)
3. **Create controllers** in `controllers/` with business logic
4. **Create routes** in `routes/` and link them to controllers
5. **Create middleware** in `middleware/` for auth, validation, etc.
6. **Mount routes** in `app.js` using `app.use('/api/...', routes)`

---

## 🎯 Benefits of This Structure

- **Separation of Concerns:** Each directory has a specific purpose
- **Maintainability:** Easy to find and modify code
- **Scalability:** Easy to add new features without cluttering
- **Testability:** Each component can be tested independently
- **Team Collaboration:** Clear structure helps multiple developers work together


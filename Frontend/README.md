# Automated Certificate Approval System - Frontend

A production-quality React frontend built with Vite, React Router, Axios, and Tailwind CSS.

## 🚀 Features

- **JWT-based Authentication** - Secure login and registration
- **Role-based Dashboards** - Separate views for Student, HOD, and Admin
- **Protected Routes** - Route guards based on authentication and roles
- **Responsive Design** - Fully responsive on mobile and desktop
- **Clean UI** - Modern, minimal interface built with Tailwind CSS
- **Error Handling** - Comprehensive error handling and loading states
- **API Integration** - Complete integration with backend APIs

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on http://localhost:5000

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, defaults to localhost:5000):
```env
VITE_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
Frontend/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Select.jsx
│   │   ├── Textarea.jsx
│   │   ├── Layout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── CertificateCard.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── EmptyState.jsx
│   ├── pages/             # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── StudentDashboard.jsx
│   │   ├── HodDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── context/           # React Context
│   │   └── AuthContext.jsx
│   ├── services/          # API services
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── certificateService.js
│   ├── utils/             # Utility functions
│   │   ├── constants.js
│   │   └── formatDate.js
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles with Tailwind
├── public/                # Static assets
└── package.json
```

## 🔐 Authentication Flow

1. User registers/logs in through `/login` or `/register`
2. JWT token is stored in localStorage
3. Token is automatically attached to API requests via Axios interceptor
4. Protected routes check authentication status
5. User is redirected to role-specific dashboard

## 👥 User Roles

### STUDENT
- Register and login
- Submit certificate applications
- View own applications
- Dashboard: `/dashboard` (redirects to StudentDashboard)

### HOD (Head of Department)
- All STUDENT permissions
- View pending applications from their department
- Approve/reject applications
- Dashboard: `/dashboard` (redirects to HodDashboard)

### ADMIN
- View HOD-approved applications
- Final approval/rejection of applications
- Dashboard: `/dashboard` (redirects to AdminDashboard)

## 🎨 Styling

The project uses Tailwind CSS for styling. The design is clean, minimal, and professional with:
- Consistent color scheme (primary blue)
- Responsive grid layouts
- Clean card-based UI
- Proper spacing and typography

## 🔌 API Integration

All API calls are made through service files:
- `authService.js` - Authentication endpoints
- `certificateService.js` - Certificate endpoints

Axios interceptors handle:
- Adding JWT tokens to requests
- Handling 401 errors (automatic logout)
- Error formatting

## 🚦 Routes

- `/` - Redirects to `/dashboard`
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Role-based dashboard (protected)

## 🏗️ Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📝 Notes

- Tokens are stored in localStorage
- The app automatically redirects unauthenticated users to login
- Protected routes check both authentication and role permissions
- All API errors are handled gracefully with user-friendly messages
- Loading states are shown during API calls
- Empty states are displayed when no data is available

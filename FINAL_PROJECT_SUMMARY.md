# Car Showcase API - Final Project Summary

## Project Overview
A complete full-stack car showcase application with authentication, role-based access control, and a modern admin panel. Built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Tech Stack
- **Backend**: Node.js, Express 5.2.1
- **Database**: MongoDB with Mongoose 9.1.2
- **Authentication**: JWT (jsonwebtoken), bcryptjs
- **Email**: Nodemailer 7.0.12
- **File Upload**: Multer 2.0.2
- **Logging**: Winston 3.19.0 with daily rotate files
- **Validation**: Joi 18.0.2
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## Project Structure
```
5-oy 10-dars/
├── config/
│   └── db.config.js              # Database configuration
├── controller/
│   ├── admin.controller.js       # User role management
│   ├── auth.controller.js        # Authentication logic
│   ├── car.controller.js         # Car CRUD operations
│   ├── category.controller.js    # Category CRUD operations
│   ├── profile.controller.js     # User profile
│   └── upload.controller.js      # File upload handling
├── middleware/
│   ├── authorization.js          # Admin role verification
│   ├── car-validation.middleware.js
│   ├── category-validation.middleware.js
│   ├── check-auth.js             # Authentication check
│   ├── error.middleware.js       # Global error handler
│   ├── forgot-password-validation.middleware.js
│   ├── login-validation.middleware.js
│   ├── refresh-token.middleware.js
│   ├── register-validator.middleware.js
│   ├── resend-otp-validation.middleware.js
│   ├── superadmin.js             # SuperAdmin role verification
│   └── verify-validation.middleware.js
├── public/
│   ├── admin-panel.html          # Admin dashboard
│   ├── admin-script.js           # Admin panel logic
│   ├── admin-styles.css          # Admin panel styles
│   ├── index.html                # Landing page
│   ├── login.html                # Login page
│   └── register.html             # Registration page
├── router/
│   ├── admin.routes.js           # Admin endpoints
│   ├── auth.routes.js            # Auth endpoints
│   ├── car.routes.js             # Car endpoints
│   ├── category.routes.js        # Category endpoints
│   ├── profile.routes.js         # Profile endpoints
│   └── upload.routes.js          # Upload endpoints
├── schema/
│   ├── auth.schema.js            # User model
│   ├── car.schema.js             # Car model
│   ├── category.schema.js        # Category model
│   └── log.schema.js             # Log model
├── seeds/
│   └── car-seeds.js              # Database seeder
├── utils/
│   ├── custom-error-handler.js   # Custom error class
│   ├── email-sender.js           # Email service
│   ├── logger.js                 # Winston logger configuration
│   ├── multer.js                 # File upload configuration
│   └── token-generator.js        # JWT token generation
├── validator/
│   ├── change-password.validation.js
│   ├── forgot-password.validation.js
│   ├── login.validator.js
│   ├── register.validation.js
│   ├── resend-otp.validation.js
│   └── verify.validation.js
├── .env                          # Environment variables
├── .gitignore
├── index.js                      # Main application file
└── package.json
```

## Key Features

### 1. Authentication System
- **User Registration** with email verification (6-digit OTP)
- **Email Verification** with OTP expiration (5 minutes)
- **Login** with JWT tokens (access + refresh)
- **Password Reset** with OTP verification
- **Password Change** for authenticated users
- **Logout** functionality
- **OTP Resend** capability

### 2. Role-Based Access Control
- **User**: Basic access, can view cars and categories
- **Admin**: Can create/edit/delete cars and categories
- **SuperAdmin**: Can upgrade/downgrade user roles + admin capabilities

### 3. Category Management
- Create categories (Admin only)
- View all categories (Public)
- Update categories (Admin only)
- Delete categories (Admin only)
- Category tracking (created_by field)

### 4. Car Management
- Create cars with detailed specifications (Admin only)
- View all cars with filtering (Public)
  - Filter by category
  - Filter by fuel type
  - Filter by price range
  - Filter by brand
- Update car details (Admin only)
- Delete cars (Admin only)
- Car specifications include:
  - Name, Brand, Model, Year
  - Price, Color, Mileage
  - Fuel Type, Transmission, Engine
  - Image URL, Description
  - Category association

### 5. Admin Panel Features
- **Dashboard**: Overview statistics
  - Total users count
  - Total categories count
  - Total cars count
  - User role display
- **User Management**: (SuperAdmin only)
  - View all users
  - Upgrade users to admin
  - Downgrade admins to user
- **Category Management**:
  - Add new categories
  - Edit existing categories
  - Delete categories
  - View category creator
- **Car Management**:
  - Add new cars with full details
  - Edit existing cars
  - Delete cars
  - Filter by category and fuel type
  - Grid view with images
- **Profile Management**:
  - View user information
  - Change password

### 6. Logging System
- **Winston Logger** with daily rotate files
- Three separate log files:
  - all-logs: All log levels
  - error-logs: Errors only (30 days retention)
  - warning-logs: Warnings only (30 days retention)
- **Database Logging**: Logs saved to MongoDB
- **Request Logging**: Every HTTP request logged with:
  - Method and path
  - IP address
  - User agent
  - User email (if authenticated)
- **Error Logging**: Comprehensive error tracking with stack traces

### 7. Error Handling
- Custom error handler class
- Global error middleware
- Specific error types:
  - Unauthorized (401)
  - Bad Request (400)
  - Not Found (404)
  - Already Exists (409)
  - Forbidden (403)
- Mongoose validation error handling
- JWT error handling
- Duplicate field error handling

### 8. File Upload
- Image upload with Multer
- File storage in /upload/images
- Unique filename generation with timestamps
- Static file serving

## API Endpoints

### Authentication Routes
```
POST   /register                 - Register new user
POST   /verify                   - Verify email with OTP
POST   /login                    - Login user
POST   /logout                   - Logout user
GET    /refresh_token            - Refresh access token
POST   /resend_otp               - Resend verification OTP
POST   /resend-otp               - Resend verification OTP (alternative)
POST   /forgot_password          - Request password reset
POST   /forgot-password          - Request password reset (alternative)
PUT    /change-password          - Change password
POST   /change_password          - Change password (alternative)
```

### Admin Routes (SuperAdmin only)
```
PUT    /role_upgrade             - Upgrade user to admin
PUT    /role_downgrade           - Downgrade admin to user
GET    /get_all_user             - Get all users
```

### Profile Routes
```
GET    /profile                  - Get user profile
GET    /get-profile              - Get user profile (alternative)
```

### Category Routes
```
GET    /categories               - Get all categories (Public)
GET    /categories/:id           - Get single category (Public)
POST   /categories               - Create category (Admin)
PUT    /categories/:id           - Update category (Admin)
DELETE /categories/:id           - Delete category (Admin)
```

### Car Routes
```
GET    /cars                     - Get all cars with filters (Public)
GET    /cars/:id                 - Get single car (Public)
GET    /categories/:category_id/cars - Get cars by category (Public)
POST   /cars                     - Create car (Admin)
PUT    /cars/:id                 - Update car (Admin)
DELETE /cars/:id                 - Delete car (Admin)
```

### Upload Routes
```
POST   /upload                   - Upload single image
POST   /multiple-upload          - Upload multiple images
```

## Environment Variables
```env
PORT=4001
SECRET_KEY="your_secret_key_here"
REFRESH_SECRET_KEY=IDK
APP_KEY="ubllcarzqskxcpie"
MONGO_URI="mongodb+srv://..."
```

## Database Models

### User (Auth) Schema
- username (String, 3-30 chars, unique)
- email (String, unique, lowercase)
- password (String, hashed, min 8 chars)
- role (Enum: user/admin/superadmin)
- birth_year (Number, 1900-2013)
- otp (String, nullable)
- otpTime (Number, nullable)
- isVerified (Boolean, default: false)
- timestamps (createdAt, updatedAt)

### Category Schema
- name (String, 3-50 chars, unique, uppercase)
- description (String, max 500 chars, optional)
- created_by (ObjectId, ref: Auth)
- timestamps

### Car Schema
- name (String, 2-100 chars)
- brand (String, 2-50 chars)
- model (String, 1-50 chars)
- year (Number, 1900-current+1)
- price (Number, min 0)
- color (String, 2-30 chars)
- mileage (Number, min 0)
- fuel_type (Enum: petrol/diesel/electric/hybrid/gas)
- transmission (Enum: automatic/manual/cvt/semi-automatic)
- engine (String, 2-30 chars)
- image_url (String, optional)
- description (String, max 1000 chars, optional)
- category_id (ObjectId, ref: Category)
- created_by (ObjectId, ref: Auth)
- timestamps

### Log Schema
- level (String: info/warn/error/debug)
- message (String)
- meta (Mixed, optional)
- timestamp (Date)

## Security Features
1. **Password Hashing**: bcryptjs with 14 salt rounds
2. **JWT Authentication**: Separate access and refresh tokens
3. **Cookie-based tokens**: httpOnly cookies for security
4. **OTP Expiration**: Time-limited verification codes
5. **Role-based Access**: Middleware protection on sensitive routes
6. **Input Validation**: Joi validation on all inputs
7. **Error Sanitization**: No sensitive data in error messages
8. **CORS Configuration**: Controlled cross-origin requests

## Installation & Setup

1. **Install Dependencies**:
```bash
npm install
```

2. **Configure Environment**:
Create `.env` file with required variables

3. **Start MongoDB**:
Ensure MongoDB is running (local or cloud)

4. **Run Application**:
```bash
npm start        # Production
npm run dev      # Development (with nodemon)
```

5. **Seed Database** (Optional):
```bash
npm run seed
```

6. **Access Application**:
- API: http://localhost:4001
- Frontend: http://localhost:4001/index.html
- Admin Panel: http://localhost:4001/admin-panel.html
- Login: http://localhost:4001/login.html
- Register: http://localhost:4001/register.html

## Testing the Application

1. **Register a user**: Visit /register.html
2. **Verify email**: Check email for OTP code
3. **Login**: Use credentials at /login.html
4. **Access Admin Panel**: After login, redirects to admin panel
5. **Test Features**:
   - Create categories
   - Add cars
   - Filter and search
   - Manage users (if SuperAdmin)

## Fixed Issues
1. ✅ Custom error handler returns correct status code (409 for AlreadyExist)
2. ✅ Profile route accessible via both `/profile` and `/get-profile`
3. ✅ Auth routes support both snake_case and kebab-case
4. ✅ Static files served from /public directory
5. ✅ Admin panel fully functional with all CRUD operations
6. ✅ Error middleware with comprehensive logging
7. ✅ All routes properly protected with middleware
8. ✅ Category and car validation working correctly

## Production Checklist
- ✅ Environment variables configured
- ✅ Database connection stable
- ✅ Error handling implemented
- ✅ Logging system active
- ✅ Authentication working
- ✅ Authorization implemented
- ✅ Input validation active
- ✅ Admin panel operational
- ✅ Static files serving
- ✅ CORS configured
- ⚠️ Email service configured (requires valid SMTP)
- ⚠️ Production MongoDB URI needed
- ⚠️ Secret keys should be changed for production

## Future Enhancements (Optional)
- Add pagination for large datasets
- Implement search functionality
- Add image upload preview
- Create public-facing car showcase page
- Add favorites/wishlist feature
- Implement real-time notifications with Socket.io
- Add export functionality (CSV/PDF)
- Implement rate limiting
- Add API documentation (Swagger)
- Create mobile-responsive improvements

## Notes
- All passwords are hashed with bcryptjs
- OTP codes expire after 5 minutes
- Access tokens expire after 15 minutes
- Refresh tokens expire after 30 days
- Logs rotate daily and are retained based on level
- Images are stored in /upload/images directory
- Admin panel requires authentication
- SuperAdmin role has full system access

## Support
For issues or questions, please refer to the documentation or create an issue in the project repository.

---
**Project Status**: ✅ COMPLETE AND FULLY FUNCTIONAL
**Last Updated**: January 7, 2026

# API Documentation - Car Showcase

## Base URL
```
http://localhost:4001
```

## Authentication
Most endpoints require authentication via JWT tokens stored in HTTP-only cookies.

**Headers Required**:
- `Content-Type: application/json`

**Cookies** (set automatically after login):
- `access_token`: Short-lived token (15 minutes)
- `refresh_token`: Long-lived token (30 days)

---

## Authentication Endpoints

### 1. Register User
Create a new user account.

**Endpoint**: `POST /register`

**Request Body**:
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "birth_year": 1995
}
```

**Validations**:
- username: 3-30 characters, unique
- email: valid email format, unique
- password: minimum 8 characters
- birth_year: 1900 to current_year-13

**Success Response** (201):
```json
{
  "message": "you are registred ✌️"
}
```

**Error Responses**:
- 400: Validation error
- 409: Email or username already exists

---

### 2. Verify Email
Verify email with OTP code sent to email.

**Endpoint**: `POST /verify`

**Request Body**:
```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

**Success Response** (200):
```json
{
  "message": "Succes",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
- 400: Invalid OTP or expired OTP
- 404: User not found

---

### 3. Login
Login with email and password.

**Endpoint**: `POST /login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response** (200):
```json
{
  "message": "Succes",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
- 401: Invalid password or not verified
- 404: User not found

---

### 4. Logout
Logout user and clear tokens.

**Endpoint**: `POST /logout` or `GET /logout`

**Authentication**: Required

**Success Response** (200):
```json
{
  "message": "you are logged out"
}
```

---

### 5. Resend OTP
Resend verification code to email.

**Endpoint**: `POST /resend-otp` or `POST /resend_otp`

**Request Body**:
```json
{
  "email": "john@example.com"
}
```

**Success Response** (200):
```json
{
  "message": "verification code resent"
}
```

**Error Responses**:
- 401: User not registered

---

### 6. Forgot Password
Reset password using OTP verification.

**Endpoint**: `POST /forgot-password` or `POST /forgot_password`

**Request Body**:
```json
{
  "email": "john@example.com",
  "otp": "123456",
  "new_password": "newpassword123"
}
```

**Success Response** (200):
```json
{
  "message": "Password changed"
}
```

**Error Responses**:
- 400: Invalid or expired OTP
- 401: User not found or not verified

---

### 7. Change Password
Change password for authenticated user.

**Endpoint**: `PUT /change-password` or `POST /change_password`

**Authentication**: Required

**Request Body**:
```json
{
  "old_password": "password123",
  "new_password": "newpassword456"
}
```

**Success Response** (200):
```json
{
  "message": "Password changed successfully"
}
```

**Error Responses**:
- 401: Old password incorrect
- 404: User not found

---

### 8. Refresh Token
Get new access token using refresh token.

**Endpoint**: `GET /refresh_token`

**Success Response** (200):
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## Profile Endpoints

### 1. Get Profile
Get authenticated user's profile.

**Endpoint**: `GET /get-profile` or `GET /profile`

**Authentication**: Required

**Success Response** (200):
```json
{
  "_id": "60d5f9b5c8f5a12e8c8b4567",
  "username": "johndoe",
  "email": "john@example.com",
  "role": "user",
  "birth_year": 1995,
  "isVerified": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

## Admin Endpoints (SuperAdmin Only)

### 1. Get All Users
Get list of all users.

**Endpoint**: `GET /get_all_user`

**Authentication**: Required (SuperAdmin)

**Success Response** (200):
```json
[
  {
    "_id": "60d5f9b5c8f5a12e8c8b4567",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user",
    "birth_year": 1995,
    "isVerified": true,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### 2. Upgrade User Role
Upgrade user to admin role.

**Endpoint**: `PUT /role_upgrade`

**Authentication**: Required (SuperAdmin)

**Request Body**:
```json
{
  "id": "60d5f9b5c8f5a12e8c8b4567"
}
```

**Success Response** (200):
```json
{
  "message": "user role is upgrade"
}
```

**Error Responses**:
- 403: Not a SuperAdmin
- 404: User not found

---

### 3. Downgrade User Role
Downgrade admin to user role.

**Endpoint**: `PUT /role_downgrade`

**Authentication**: Required (SuperAdmin)

**Request Body**:
```json
{
  "id": "60d5f9b5c8f5a12e8c8b4567"
}
```

**Success Response** (200):
```json
{
  "message": "user role is downgrade"
}
```

---

## Category Endpoints

### 1. Get All Categories
Get all categories (public).

**Endpoint**: `GET /categories`

**Success Response** (200):
```json
{
  "count": 2,
  "categories": [
    {
      "_id": "60d5f9b5c8f5a12e8c8b4567",
      "name": "SUV",
      "description": "Sport Utility Vehicles",
      "created_by": {
        "_id": "60d5f9b5c8f5a12e8c8b4568",
        "username": "admin",
        "email": "admin@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Get Single Category
Get category by ID (public).

**Endpoint**: `GET /categories/:id`

**Success Response** (200):
```json
{
  "category": {
    "_id": "60d5f9b5c8f5a12e8c8b4567",
    "name": "SUV",
    "description": "Sport Utility Vehicles",
    "created_by": {
      "_id": "60d5f9b5c8f5a12e8c8b4568",
      "username": "admin",
      "email": "admin@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Responses**:
- 404: Category not found

---

### 3. Create Category
Create new category (Admin only).

**Endpoint**: `POST /categories`

**Authentication**: Required (Admin/SuperAdmin)

**Request Body**:
```json
{
  "name": "SUV",
  "description": "Sport Utility Vehicles"
}
```

**Success Response** (201):
```json
{
  "message": "Category created successfully",
  "category": {
    "_id": "60d5f9b5c8f5a12e8c8b4567",
    "name": "SUV",
    "description": "Sport Utility Vehicles",
    "created_by": "60d5f9b5c8f5a12e8c8b4568",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Responses**:
- 403: Not an admin
- 409: Category already exists

---

### 4. Update Category
Update category (Admin only).

**Endpoint**: `PUT /categories/:id`

**Authentication**: Required (Admin/SuperAdmin)

**Request Body**:
```json
{
  "name": "SUV Updated",
  "description": "Updated description"
}
```

**Success Response** (200):
```json
{
  "message": "Category updated successfully",
  "category": {
    "_id": "60d5f9b5c8f5a12e8c8b4567",
    "name": "SUV UPDATED",
    "description": "Updated description"
  }
}
```

**Error Responses**:
- 403: Not an admin
- 404: Category not found
- 409: Category name already exists

---

### 5. Delete Category
Delete category (Admin only).

**Endpoint**: `DELETE /categories/:id`

**Authentication**: Required (Admin/SuperAdmin)

**Success Response** (200):
```json
{
  "message": "Category deleted successfully"
}
```

**Error Responses**:
- 403: Not an admin
- 404: Category not found

---

## Car Endpoints

### 1. Get All Cars
Get all cars with optional filters (public).

**Endpoint**: `GET /cars`

**Query Parameters**:
- `category_id`: Filter by category ID
- `min_price`: Minimum price
- `max_price`: Maximum price
- `brand`: Filter by brand
- `fuel_type`: Filter by fuel type (petrol/diesel/electric/hybrid/gas)
- `sort`: Sort fields (e.g., `price:asc`, `year:desc`)

**Example**:
```
GET /cars?category_id=60d5f9b5c8f5a12e8c8b4567&fuel_type=hybrid&sort=price:asc
```

**Success Response** (200):
```json
{
  "count": 1,
  "cars": [
    {
      "_id": "60d5f9b5c8f5a12e8c8b4569",
      "name": "Toyota RAV4",
      "brand": "Toyota",
      "model": "RAV4",
      "year": 2024,
      "price": 35000,
      "color": "Silver",
      "mileage": 0,
      "fuel_type": "hybrid",
      "transmission": "automatic",
      "engine": "2.5L Hybrid",
      "image_url": "https://example.com/image.jpg",
      "description": "Brand new Toyota RAV4",
      "category_id": {
        "_id": "60d5f9b5c8f5a12e8c8b4567",
        "name": "SUV",
        "description": "Sport Utility Vehicles"
      },
      "created_by": {
        "_id": "60d5f9b5c8f5a12e8c8b4568",
        "username": "admin",
        "email": "admin@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Get Single Car
Get car by ID (public).

**Endpoint**: `GET /cars/:id`

**Success Response** (200):
```json
{
  "car": {
    "_id": "60d5f9b5c8f5a12e8c8b4569",
    "name": "Toyota RAV4",
    "brand": "Toyota",
    "model": "RAV4",
    "year": 2024,
    "price": 35000,
    "color": "Silver",
    "mileage": 0,
    "fuel_type": "hybrid",
    "transmission": "automatic",
    "engine": "2.5L Hybrid",
    "category_id": {
      "name": "SUV"
    }
  }
}
```

**Error Responses**:
- 404: Car not found

---

### 3. Get Cars by Category
Get all cars in a specific category (public).

**Endpoint**: `GET /categories/:category_id/cars`

**Success Response** (200):
```json
{
  "count": 5,
  "cars": [...]
}
```

---

### 4. Create Car
Create new car (Admin only).

**Endpoint**: `POST /cars`

**Authentication**: Required (Admin/SuperAdmin)

**Request Body**:
```json
{
  "name": "Toyota RAV4",
  "brand": "Toyota",
  "model": "RAV4",
  "year": 2024,
  "price": 35000,
  "color": "Silver",
  "mileage": 0,
  "fuel_type": "hybrid",
  "transmission": "automatic",
  "engine": "2.5L Hybrid",
  "image_url": "https://example.com/image.jpg",
  "description": "Brand new Toyota RAV4",
  "category_id": "60d5f9b5c8f5a12e8c8b4567"
}
```

**Field Requirements**:
- name: 2-100 characters
- brand: 2-50 characters
- model: 1-50 characters
- year: 1900 to current+1
- price: >= 0
- color: 2-30 characters
- mileage: >= 0
- fuel_type: petrol/diesel/electric/hybrid/gas
- transmission: automatic/manual/cvt/semi-automatic
- engine: 2-30 characters
- category_id: valid category ID

**Success Response** (201):
```json
{
  "message": "Car created successfully",
  "car": {...}
}
```

**Error Responses**:
- 400: Validation error
- 403: Not an admin

---

### 5. Update Car
Update car details (Admin only).

**Endpoint**: `PUT /cars/:id`

**Authentication**: Required (Admin/SuperAdmin)

**Request Body**: (same as create, all fields optional)

**Success Response** (200):
```json
{
  "message": "Car updated successfully",
  "car": {...}
}
```

**Error Responses**:
- 403: Not an admin
- 404: Car not found

---

### 6. Delete Car
Delete car (Admin only).

**Endpoint**: `DELETE /cars/:id`

**Authentication**: Required (Admin/SuperAdmin)

**Success Response** (200):
```json
{
  "message": "Car deleted successfully"
}
```

**Error Responses**:
- 403: Not an admin
- 404: Car not found

---

## Upload Endpoints

### 1. Upload Single Image
Upload single image file.

**Endpoint**: `POST /upload`

**Authentication**: Required

**Request**: multipart/form-data
- Field name: `file`

**Success Response** (200):
```json
{
  "message": "File uploaded successfully",
  "fileUrl": "/images/file_1234567890.jpg"
}
```

---

### 2. Upload Multiple Images
Upload multiple image files.

**Endpoint**: `POST /multiple-upload`

**Authentication**: Required

**Request**: multipart/form-data
- Field name: `files`

**Success Response** (200):
```json
{
  "message": "Files uploaded successfully",
  "fileUrls": [
    "/images/files_1234567890.jpg",
    "/images/files_1234567891.jpg"
  ]
}
```

---

## Error Response Format

All error responses follow this format:

```json
{
  "message": "Error message here",
  "error": [] // optional additional errors
}
```

**Common HTTP Status Codes**:
- 200: Success
- 201: Created
- 400: Bad Request (validation error)
- 401: Unauthorized (authentication required)
- 403: Forbidden (insufficient permissions)
- 404: Not Found
- 409: Conflict (duplicate entry)
- 500: Internal Server Error

---

## Rate Limiting
Currently no rate limiting implemented. Consider adding for production.

## CORS
CORS is enabled for all origins with credentials support.

## Static Files
- Images: `GET /images/:filename`
- Frontend: `GET /` (index.html, login.html, etc.)

---

**API Version**: 1.0.0
**Last Updated**: January 7, 2026

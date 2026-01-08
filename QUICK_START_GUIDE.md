Ofc this was created by me Bobur Mirzo Djalolov but quick_start_guide created by Chatgpt
# Quick Start Guide - Car Showcase API

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Email account for SMTP (Gmail recommended)

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Configure Environment Variables
Edit the `.env` file with your configuration:

```env
PORT=4001
SECRET_KEY="your_secret_key_here"
REFRESH_SECRET_KEY="your_refresh_secret_key"
APP_KEY="your_app_key_for_email"
MONGO_URI="your_mongodb_connection_string"
```

### MongoDB URI Format:
- **Local**: `mongodb://localhost:27017/car_showcase`
- **Cloud**: `mongodb+srv://username:password@cluster.mongodb.net/car_showcase`

## Step 3: Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## Step 4: Access the Application

1. **Landing Page**: http://localhost:4001
2. **Register**: http://localhost:4001/register.html
3. **Login**: http://localhost:4001/login.html
4. **Admin Panel**: http://localhost:4001/admin-panel.html

## Step 5: Create Your First Account

1. Go to **Register page**
2. Fill in the form:
   - Username (min 3 characters)
   - Email (valid email)
   - Password (min 8 characters)
   - Birth Year (must be 13+ years old)
3. Click "Register"
4. Check your email for the 6-digit verification code
5. Enter the code and verify
6. You'll be automatically logged in and redirected to the admin panel

## Step 6: Explore the Admin Panel

After logging in, you can:

### Dashboard Tab
- View statistics (users, categories, cars)
- See your role

### Users Tab (SuperAdmin only)
- View all registered users
- Upgrade users to admin
- Downgrade admins to user

### Categories Tab
- Create new categories
- Edit existing categories
- Delete categories
- View who created each category

### Cars Tab
- Add new cars with full details
- Edit existing cars
- Delete cars
- Filter by category and fuel type
- View car cards with images

### Profile Tab
- View your profile information
- Change your password

## API Testing with cURL

### Register a User
```bash
curl -X POST http://localhost:4001/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "birth_year": 2000
  }'
```

### Login
```bash
curl -X POST http://localhost:4001/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Profile (authenticated)
```bash
curl -X GET http://localhost:4001/get-profile \
  -H "Content-Type: application/json" \
  -b cookies.txt
```

### Create Category (admin only)
```bash
curl -X POST http://localhost:4001/categories \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "name": "SUV",
    "description": "Sport Utility Vehicles"
  }'
```

### Get All Categories
```bash
curl -X GET http://localhost:4001/categories
```

### Create Car (admin only)
```bash
curl -X POST http://localhost:4001/cars \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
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
    "category_id": "category_id_here",
    "description": "Brand new Toyota RAV4 Hybrid"
  }'
```

### Get All Cars
```bash
curl -X GET http://localhost:4001/cars
```

### Filter Cars by Category
```bash
curl -X GET "http://localhost:4001/cars?category_id=category_id_here"
```

### Filter Cars by Fuel Type
```bash
curl -X GET "http://localhost:4001/cars?fuel_type=hybrid"
```

## Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution**:
- Check if MongoDB is running
- Verify MONGO_URI in .env file
- Ensure network connectivity for cloud MongoDB

### Issue: "Email not sending"
**Solution**:
- Configure valid SMTP credentials in email-sender.js
- For Gmail: Enable "Less secure app access" or use App Password
- Check APP_KEY in .env file

### Issue: "Token expired"
**Solution**:
- Login again to get new tokens
- Access tokens expire after 15 minutes
- Use refresh token endpoint to get new access token

### Issue: "Forbidden - you are not admin"
**Solution**:
- Your account needs admin role
- Ask a SuperAdmin to upgrade your role
- Or manually update role in MongoDB

### Issue: "OTP time expired"
**Solution**:
- Click "Resend Code" to get a new OTP
- OTP codes expire after 5 minutes

## Default Ports
- Application: **4001**
- MongoDB: **27017** (default)

## Directory Structure for Uploads
```
upload/
└── images/
    └── [uploaded files will be stored here]
```

## Log Files Location
```
logs/
├── all-logs-YYYY-MM-DD.log
├── error-logs-YYYY-MM-DD.log
└── warning-logs-YYYY-MM-DD.log
```

## User Roles Explained

### User (default)
- Can view all categories and cars
- Can view their own profile
- Cannot create/edit/delete content

### Admin
- All User permissions
- Can create/edit/delete categories
- Can create/edit/delete cars
- Can view their own created content

### SuperAdmin
- All Admin permissions
- Can view all users
- Can upgrade users to admin
- Can downgrade admins to user
- Full system access

## Next Steps

1. **Create Categories**: Start by adding car categories (SUV, Sedan, etc.)
2. **Add Cars**: Add cars to your categories
3. **Test Filtering**: Try filtering cars by category and fuel type
4. **Manage Users**: If SuperAdmin, test user role management
5. **Check Logs**: Review log files to see system activity

## Tips

- Always create categories before adding cars
- Use descriptive category names (they're automatically converted to UPPERCASE)
- Car images should be valid URLs
- Keep passwords secure (minimum 8 characters)
- Regular users need admin role to access management features

## Support

If you encounter issues:
1. Check the log files in `/logs` directory
2. Review error messages in the browser console
3. Verify all environment variables are set correctly
4. Ensure MongoDB is running and accessible

## Seed Database (Optional)

To populate the database with sample data:
```bash
npm run seed
```

This will create sample categories and cars for testing.

---
**Happy Building!** 🚗


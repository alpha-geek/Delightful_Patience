# Delightful Patience Hair Studio - Backend API

A complete backend API for the Delightful Patience Hair Studio booking system, built with Node.js, Express, PostgreSQL, and Sequelize.

## 🚀 Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Client, Stylist, Admin)
- Secure password hashing with bcrypt
- Token verification middleware

### 📅 Booking Management
- Create, read, update, and cancel bookings
- Multiple service booking support
- Real-time availability checking
- Booking status management
- Email notifications for bookings

### 💳 Payment Processing
- Stripe integration for secure payments
- Payment intent creation
- Webhook handling for payment status updates
- Refund processing
- Payment history tracking

### 📧 Email Notifications
- Booking confirmations
- Appointment reminders
- Contact form notifications
- Professional email templates

### 👥 User Management
- User registration and login
- Profile management
- Admin user management
- User status control

### 📊 Admin Dashboard
- Comprehensive analytics
- Revenue tracking
- Booking statistics
- User management
- System monitoring

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT + bcrypt
- **Payments**: Stripe
- **Email**: Nodemailer
- **Security**: Helmet, CORS, Rate Limiting

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=delightful_patience_db
   DB_USER=postgres
   DB_PASSWORD=your_password

   # JWT Configuration
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRES_IN=7d

   # Email Configuration (Gmail)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=Delightful Patience Hair Studio <your_email@gmail.com>

   # Stripe Configuration
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

   # Frontend URL (for CORS)
   FRONTEND_URL=http://localhost:3000

   # Admin Configuration
   ADMIN_EMAIL=admin@delightfulpatience.com
   ADMIN_PASSWORD=admin123
   ```

4. **Set up PostgreSQL database**
   ```sql
   CREATE DATABASE delightful_patience_db;
   CREATE USER your_username WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE delightful_patience_db TO your_username;
   ```

5. **Run the application**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `GET /api/auth/verify` - Verify token

### Bookings
- `GET /api/bookings` - Get all bookings (admin/stylist)
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id/status` - Update booking status
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `GET /api/bookings/available-slots/:date` - Get available time slots

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)
- `DELETE /api/services/:id` - Delete service (admin)
- `GET /api/services/categories/list` - Get service categories

### Contacts
- `POST /api/contacts` - Submit contact form
- `GET /api/contacts` - Get all contacts (admin)
- `GET /api/contacts/:id` - Get contact by ID (admin)
- `PUT /api/contacts/:id/status` - Update contact status (admin)
- `DELETE /api/contacts/:id` - Delete contact (admin)
- `GET /api/contacts/stats/overview` - Get contact statistics (admin)

### Payments
- `POST /api/payments/create-payment-intent` - Create payment intent
- `POST /api/payments/webhook` - Stripe webhook handler
- `GET /api/payments/:id` - Get payment by ID
- `GET /api/payments/my-payments` - Get user's payments
- `GET /api/payments/admin/all` - Get all payments (admin)
- `POST /api/payments/:id/refund` - Process refund (admin)

### Admin
- `GET /api/admin/dashboard` - Admin dashboard overview
- `GET /api/admin/users` - Get all users (admin)
- `PUT /api/admin/users/:id/status` - Update user status (admin)
- `POST /api/admin/send-reminders` - Send reminder emails (admin)
- `GET /api/admin/analytics/bookings` - Booking analytics (admin)
- `GET /api/admin/analytics/revenue` - Revenue analytics (admin)
- `GET /api/admin/settings` - System settings (admin)

## 🔐 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### User Roles
- **Client**: Can book services, view their bookings, make payments
- **Stylist**: Can view and manage bookings, update booking status
- **Admin**: Full access to all features, user management, analytics

## 💳 Payment Integration

The API integrates with Stripe for payment processing:

1. **Create Payment Intent**: Client creates a payment intent for their booking
2. **Client-Side Payment**: Frontend handles payment with Stripe Elements
3. **Webhook Processing**: Server processes payment status updates via webhooks
4. **Booking Confirmation**: Successful payments automatically confirm bookings

## 📧 Email Notifications

The system sends automated emails for:
- Booking confirmations
- Appointment reminders
- Contact form submissions
- Status updates

Email templates are customizable and support HTML formatting.

## 🗄️ Database Schema

### Users
- Authentication and profile information
- Role-based access control
- Account status management

### Services
- Service catalog with categories
- Pricing and duration information
- Active/inactive status

### Bookings
- Appointment scheduling
- Multiple service support
- Status tracking
- Payment integration

### Contacts
- Contact form submissions
- Status and priority management
- Response tracking

### Payments
- Stripe payment integration
- Payment status tracking
- Refund processing

## 🚀 Deployment

### Environment Variables
Ensure all required environment variables are set in production.

### Database
- Use a production PostgreSQL instance
- Set up proper backups
- Configure connection pooling

### Security
- Use HTTPS in production
- Set secure JWT secrets
- Configure CORS properly
- Enable rate limiting

### Monitoring
- Set up logging
- Monitor API performance
- Track error rates
- Set up alerts

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server with nodemon

# Production
npm start           # Start production server

# Database
npm run db:migrate  # Run database migrations
npm run db:seed     # Seed database with initial data
npm run db:reset    # Reset database (drop, create, migrate, seed)
```

## 🔍 Health Check

Check API status:
```bash
curl http://localhost:5000/api/health
```

## 📊 Admin Access

Default admin credentials:
- Email: `admin@delightfulpatience.com`
- Password: `admin123`

**Important**: Change these credentials in production!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Email: info@delightfulpatience.com
- Phone: (073) 769 7303

---

**Delightful Patience Hair Studio** - Making beauty accessible, one appointment at a time.

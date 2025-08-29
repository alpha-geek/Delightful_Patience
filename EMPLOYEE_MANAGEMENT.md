# Employee Management System

## Overview

The Delightful Patience Hair Studio now includes a comprehensive employee management system that allows administrators to:

- Add and manage stylists and other employees
- Assign employees to bookings
- Track employee earnings and commissions
- Calculate monthly earnings automatically

## Features

### 1. Employee Management

#### Adding Employees
- Navigate to Admin Dashboard → Employees tab
- Click "Add Employee" button
- Fill in employee details:
  - **Name**: Employee's full name
  - **Email**: Contact email address
  - **Phone**: Contact phone number
  - **Position**: Stylist, Senior Stylist, Junior Stylist, or Apprentice
  - **Commission Rate**: Percentage of service revenue (e.g., 25%)
  - **Hourly Rate**: Base hourly rate for time-based calculations
  - **Specialization**: Areas of expertise (optional)
  - **Notes**: Additional information (optional)

#### Managing Employees
- View all employees in a card-based layout
- Filter by position or search by name/email
- Activate/deactivate employees
- Delete employees (with safety checks for active bookings)

### 2. Booking Assignment

#### Assigning Employees to Bookings
- Go to Admin Dashboard → Bookings tab
- For each booking, use the "Assign Employee" dropdown
- Select an active employee from the list
- The assignment is saved automatically

#### Viewing Assignments
- Assigned employee name appears in booking details
- Filter bookings by employee (future feature)

### 3. Earnings Calculation

#### Automatic Calculation
The system automatically calculates employee earnings based on:
- **Commission Earnings**: Percentage of completed booking revenue
- **Hourly Earnings**: Time worked × hourly rate
- **Total Earnings**: Commission + Hourly earnings

#### Monthly Earnings View
- Navigate to Admin Dashboard → Earnings tab
- View current month earnings for all active employees
- See breakdown of:
  - Total bookings completed
  - Total revenue generated
  - Hours worked
  - Commission earned
  - Hourly earnings
  - Total earnings

## Database Schema

### Employee Model
```javascript
{
  id: UUID (Primary Key)
  name: String (Required)
  email: String (Required, Unique)
  phone: String
  position: ENUM ('stylist', 'senior_stylist', 'junior_stylist', 'apprentice')
  specialization: Text
  commissionRate: Decimal (5,2) // Percentage
  hourlyRate: Decimal (10,2)
  isActive: Boolean
  hireDate: Date
  notes: Text
  createdAt: DateTime
  updatedAt: DateTime
}
```

### EmployeeEarnings Model
```javascript
{
  id: UUID (Primary Key)
  employeeId: UUID (Foreign Key)
  month: Integer (1-12)
  year: Integer
  totalBookings: Integer
  totalRevenue: Decimal (10,2)
  totalHours: Decimal (5,2)
  commissionEarnings: Decimal (10,2)
  hourlyEarnings: Decimal (10,2)
  totalEarnings: Decimal (10,2)
  status: ENUM ('pending', 'calculated', 'paid')
  paidDate: DateTime
  notes: Text
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Updated Booking Model
```javascript
{
  // ... existing fields
  employeeId: UUID (Foreign Key to Employee)
}
```

## API Endpoints

### Employee Management
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Employee Assignment
- `POST /api/employees/:id/assign-booking` - Assign employee to booking

### Earnings Management
- `POST /api/employees/:id/calculate-earnings` - Calculate monthly earnings
- `GET /api/employees/:id/earnings` - Get employee earnings
- `PUT /api/employees/earnings/:id/pay` - Mark earnings as paid

## Usage Examples

### Adding a New Stylist
1. Go to Admin Dashboard
2. Click "Employees" tab
3. Click "Add Employee"
4. Fill in details:
   - Name: "Sarah Johnson"
   - Email: "sarah@delightfulpatience.com"
   - Position: "Stylist"
   - Commission Rate: 25%
   - Hourly Rate: R50.00
5. Click "Add Employee"

### Assigning Employee to Booking
1. Go to Admin Dashboard → Bookings
2. Find the booking you want to assign
3. Use the "Assign Employee" dropdown
4. Select "Sarah Johnson (Stylist)"
5. The assignment is saved automatically

### Viewing Monthly Earnings
1. Go to Admin Dashboard → Earnings
2. View current month earnings for all active employees
3. Each card shows:
   - Employee name and position
   - Number of bookings completed
   - Total revenue generated
   - Commission and hourly earnings
   - Total earnings for the month

## Security Features

- Admin authentication required for all employee management functions
- Validation of employee data (email format, commission rate limits, etc.)
- Safety checks when deleting employees (prevents deletion if active bookings exist)
- Proper error handling and user feedback

## Future Enhancements

- Employee performance analytics
- Advanced filtering and reporting
- Employee scheduling system
- Commission rate tiers based on performance
- Integration with payroll systems
- Employee portal for viewing their own earnings
- Automated earnings calculation and payment reminders

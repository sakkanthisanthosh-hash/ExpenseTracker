# Expense Tracker - Feature Documentation

## 🎯 Core Features

### 1. User Authentication
- **Sign Up**: Create new user accounts with name, email, and password
- **Login**: Secure authentication with JWT tokens
- **Protected Routes**: Automatic redirect to login for unauthorized users
- **Session Management**: Persistent login with localStorage

### 2. Expense Management
- **Add Expenses**: Create expenses with title, amount, category, date, and description
- **Edit Expenses**: Update existing expense details
- **Delete Expenses**: Remove expenses from the system
- **Complete/Pending**: Mark expenses as completed or pending
- **Real-time Updates**: Instant UI updates after operations

### 3. Dashboard Overview
- **Statistics Cards**: Total expenses, transaction count, category count
- **Tabbed Interface**: Easy navigation between different features
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🌟 Six Unique Features

### Feature 1: Todo List for Expense Tracking
**Location**: Dashboard → Todo List tab

**Functionality**:
- View only pending (incomplete) expenses
- Mark expenses as completed
- Calculate total pending expenses
- Filter and manage expense todos
- Visual indicators for completed vs pending items

**Use Case**: Track expenses that need to be paid or verified

---

### Feature 2: Budget Planning & Limits
**Location**: Dashboard → Budget Planning tab

**Functionality**:
- Set monthly or weekly budgets for each category
- Set total budget limit
- Visual progress bars showing spending vs budget
- Color-coded warnings (green/yellow/red)
- Track remaining budget per category
- Percentage-based progress indicators

**Use Case**: Control spending and avoid overspending in specific categories

---

### Feature 3: Expense Analytics & Charts
**Location**: Dashboard → Analytics tab

**Functionality**:
- Interactive pie charts showing category distribution
- Bar charts comparing category spending
- Period filtering (Last 7 days, This Month, This Year)
- Average expense calculations
- Total spending statistics
- Category breakdown with percentages

**Use Case**: Understand spending patterns and identify areas of high expenditure

---

### Feature 4: Expense History & Filters
**Location**: Dashboard → History & Filters tab

**Functionality**:
- Advanced filtering by:
  - Category
  - Date range (start/end date)
  - Search term (title/description)
  - Completion status
- Multiple sort options:
  - Date (newest/oldest)
  - Amount (high to low / low to high)
  - Title (alphabetical)
- Detailed expense view with timestamps
- Quick edit and delete actions

**Use Case**: Find specific expenses quickly and analyze historical data

---

### Feature 5: Monthly/Weekly Reports
**Location**: Dashboard → Reports tab

**Functionality**:
- Generate monthly reports
- Generate weekly reports
- Generate yearly reports
- Category breakdown with percentages
- Completed vs pending expense summary
- Average expense per transaction
- Total spending statistics
- Period-based filtering

**Use Case**: Create comprehensive reports for budgeting, tax purposes, or financial planning

---

### Feature 6: Export Expenses to CSV
**Location**: Dashboard → Export tab

**Functionality**:
- Export to CSV format (Excel compatible)
- Export to JSON format
- Apply filters before export:
  - Category filter
  - Date range filter
  - Completion status filter
- Preview before exporting
- Automatic file naming with date
- Download ready-to-use files

**Use Case**: Backup data, share with accountants, import into other tools, or create external reports

## 📊 Additional Features

### Category Management
- Six predefined categories:
  - Food
  - Transport
  - Shopping
  - Bills
  - Entertainment
  - Other
- Color-coded category badges
- Category-based filtering and grouping

### Responsive Design
- Mobile-first approach
- Tailwind CSS for modern styling
- Smooth animations and transitions
- Intuitive user interface

### Real-time Statistics
- Automatic calculation of totals
- Category-wise spending breakdown
- Current month statistics
- Dynamic updates on expense changes

## 🎨 User Interface Features

- **Modern Design**: Clean, professional interface with Tailwind CSS
- **Color Coding**: Visual distinction between categories and statuses
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time input validation
- **Responsive Layouts**: Adaptive grid and flex layouts

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API endpoints
- Secure password storage
- Session management

## 📱 Technology Stack

### Frontend
- React 19
- Tailwind CSS
- React Router
- Axios (HTTP client)
- Recharts (data visualization)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- bcryptjs password hashing

## 🚀 Getting Started

See `SETUP.md` for detailed installation and setup instructions.

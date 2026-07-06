# 💰 Expense Tracker

A full-stack expense tracking application built with React, Tailwind CSS, Node.js, Express, and MongoDB. Features user authentication, expense management, budget planning, analytics, reports, and CSV export.

## 🚀 Features

### Core Features
- ✅ User Authentication (Signup/Login)
- ✅ Expense Management (Add, Edit, Delete)
- ✅ Todo List for expense tracking
- ✅ Dashboard with overview statistics

### Six Unique Features
1. **Budget Planning & Limits** - Set monthly/weekly budgets for categories and track spending
2. **Expense Analytics & Charts** - Visual analytics with pie charts and bar graphs
3. **Expense History & Filters** - Advanced filtering and search capabilities
4. **Monthly/Weekly Reports** - Detailed period-based expense reports
5. **Export to CSV** - Export expenses to CSV/JSON format
6. **Category Management** - Six expense categories with color coding

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## 🛠️ Installation & Setup

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the client directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## 📁 Project Structure

```
expense-tracker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── Components/     # React components
│   │   ├── Pages/          # Page components
│   │   ├── context/        # React context (Auth)
│   │   ├── utils/          # Utility functions
│   │   └── index.css       # Tailwind CSS
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── index.js            # Server entry point
│   └── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Expenses
- `GET /api/expenses` - Get all expenses (with filters)
- `GET /api/expenses/stats` - Get expense statistics
- `POST /api/expenses` - Create expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Budgets
- `GET /api/budgets` - Get all budgets
- `POST /api/budgets` - Create/update budget
- `DELETE /api/budgets/:id` - Delete budget

## 🎨 Technologies Used

### Frontend
- React 19
- Tailwind CSS
- React Router
- Axios
- Recharts (for analytics)

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- bcryptjs (password hashing)

## 📱 Usage

1. **Sign Up**: Create a new account
2. **Login**: Sign in with your credentials
3. **Add Expenses**: Use the form to add new expenses
4. **View Dashboard**: See overview statistics and recent expenses
5. **Manage Budgets**: Set budget limits for categories
6. **View Analytics**: Check spending patterns with charts
7. **Generate Reports**: Create monthly/weekly reports
8. **Export Data**: Export expenses to CSV/JSON

## 🎯 Features in Detail

### Todo List
- Mark expenses as completed/pending
- View only pending expenses
- Calculate total pending expenses

### Budget Planning
- Set monthly/weekly budgets per category
- Track spending against budgets
- Visual progress indicators
- Alert when approaching budget limits

### Analytics
- Pie charts showing category distribution
- Bar charts comparing category spending
- Period-based filtering (week/month/year)
- Average expense calculations

### History & Filters
- Filter by category, date range, search term
- Sort by date, amount, or title
- View detailed expense history

### Reports
- Monthly reports
- Weekly reports
- Yearly reports
- Category breakdown
- Status summary (completed/pending)

### Export
- Export to CSV (Excel compatible)
- Export to JSON
- Apply filters before export
- Preview before exporting

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Protected routes on frontend
- Authentication middleware on backend

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📝 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Or update MONGODB_URI in .env to use MongoDB Atlas connection string

### Port Already in Use
- Change PORT in server/.env file
- Update VITE_API_URL in client/.env accordingly

### CORS Issues
- Ensure server is running before starting client
- Check that API_URL in client matches server port

## 📧 Support

For issues or questions, please open an issue on the repository.

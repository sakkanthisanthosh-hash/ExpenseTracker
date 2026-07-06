# Quick Setup Guide

## Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

## Step 2: Set Up Backend Environment

Create a file named `.env` in the `server` folder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your-unique-super-secret-jwt-key-here
CSRF_SECRET=your-unique-csrf-secret-key-here
```

**Security Note:** Never commit your `.env` file to version control. Always use strong, unique secrets for JWT_SECRET and CSRF_SECRET.

**Note:** If you're using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

## Step 3: Start MongoDB

Make sure MongoDB is running on your system. If using local MongoDB:

**Windows:**
```bash
mongod
```

**Mac/Linux:**
```bash
sudo systemctl start mongod
# or
brew services start mongodb-community
```

## Step 4: Start Backend Server

```bash
cd server
npm start
```

You should see: `Server running on port 5000` and `MongoDB Connected`

## Step 5: Install Frontend Dependencies

Open a new terminal:

```bash
cd client
npm install
```

## Step 6: Start Frontend Development Server

```bash
cd client
npm run dev
```

The frontend will open at `http://localhost:5173` (or another port)

## Step 7: Access the Application

1. Open your browser and go to `http://localhost:5173`
2. Create an account using the Sign Up page
3. Login with your credentials
4. Start tracking your expenses!

## Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is installed and running
- Check your MONGODB_URI in server/.env
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change PORT in server/.env to another port (e.g., 5001)
- Update client/src/utils/api.js to use the new port

### Frontend Can't Connect to Backend
- Ensure backend server is running
- Check that API_URL matches your backend port
- Verify CORS is enabled in backend (already configured)

## Development Tips

- Backend auto-reload: Use `npm run dev` instead of `npm start`
- Frontend hot-reload: Already enabled with Vite
- Check browser console for errors
- Check server terminal for API errors

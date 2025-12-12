# 🎯 SPARK - College Notice Board System

A modern, feature-rich college notice board system with a stunning **Spark-themed** interface featuring bright colors, glowing animations, and smooth transitions.

![SPARK Notice Board](https://img.shields.io/badge/SPARK-Notice%20Board-orange?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?style=for-the-badge&logo=mongodb)

## ✨ Features

### 🎨 Spark Theme Design
- **Vibrant Colors**: Orange, blue, purple, and neon green accents
- **Glowing Effects**: Animated buttons and cards with glow effects
- **Smooth Animations**: Fade-in, slide-in, and floating animations
- **Responsive Layout**: Works perfectly on all devices

### 📋 Notice Management
- ✅ **Create** notices with title, description, date, category, and priority
- ✅ **Update** existing notices
- ✅ **Delete** notices with confirmation
- ✅ **File Upload** support (PDF, DOC, images)
- ✅ **View** all notices in beautiful card layout

### 🔍 Search & Filter
- 🔎 **Real-time search** by title and description
- 🏷️ **Category filter**: Academic, Events, Exams, Placements, Sports, Cultural, General
- ⚡ **Priority filter**: High, Medium, Low
- 🎯 **Combined filtering** for precise results

### 👨‍💼 Admin Mode
- Toggle between **View Mode** and **Admin Mode**
- Admin controls for editing and deleting notices
- Beautiful modal for creating/editing notices
- File upload with drag-and-drop support

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Axios** - HTTP client
- **React Icons** - Beautiful icons
- **React Toastify** - Elegant notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

### Step 1: Clone and Setup

```bash
# Navigate to project directory
cd spark

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Step 2: Configure Environment

Create a `.env` file in the root directory (already created):

```env
MONGODB_URI=mongodb://localhost:27017/spark-notice-board
PORT=5000
```

### Step 3: Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if MongoDB is installed as service)
net start MongoDB

# Or start manually
mongod
```

### Step 4: Run the Application

**Option 1: Run both servers concurrently (recommended)**
```bash
npm run dev
```

**Option 2: Run separately**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

### Step 5: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api/notices

## 🎮 Usage Guide

### For Regular Users (View Mode)

1. **Browse Notices**: View all notices on the main board
2. **Search**: Use the search bar to find specific notices
3. **Filter**: Filter by category or priority
4. **Download**: Click the download icon to get attached files

### For Administrators (Admin Mode)

1. **Enable Admin Mode**: Click the "⚙️ Admin Mode" button in the header
2. **Add Notice**:
   - Click "Add New Notice" button
   - Fill in the form (title, description, category, priority, date)
   - Optionally attach a file
   - Click "Create Notice"
3. **Edit Notice**:
   - Click the edit icon (pencil) on any notice card
   - Modify the details
   - Click "Update Notice"
4. **Delete Notice**:
   - Click the delete icon (trash) on any notice card
   - Confirm the deletion

## 📁 Project Structure

```
spark/
├── client/                  # Frontend (React + Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/
│   │   │   ├── AdminPanel/
│   │   │   ├── NoticeBoard/
│   │   │   ├── NoticeCard/
│   │   │   └── SparkButton/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                  # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Notice.js
│   ├── routes/
│   │   └── notices.js
│   └── index.js
├── uploads/                 # Uploaded files directory
├── .env                     # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🎨 Color Palette

```css
Primary Orange:   #ff6b35
Secondary Orange: #f7931e
Accent Gold:      #ffd700
Cyan Blue:        #00d4ff
Purple:           #9d4edd
Pink:             #ff006e
Neon Green:       #06ffa5
Dark Background:  #0a0e27
Card Background:  #1a1f3a
```

## 🔧 API Endpoints

### Notices API

- `GET /api/notices` - Get all notices (with optional filters)
- `GET /api/notices/:id` - Get single notice by ID
- `POST /api/notices` - Create new notice (with file upload)
- `PUT /api/notices/:id` - Update notice (with file upload)
- `DELETE /api/notices/:id` - Delete notice

### Query Parameters (GET /api/notices)

- `category` - Filter by category
- `priority` - Filter by priority
- `search` - Search in title and description

## 🌟 Features Highlight

### Spark-Themed UI Components

1. **Glowing Buttons**: Hover effects with expanding glow
2. **Animated Cards**: Shine effect on hover
3. **Dynamic Background**: Pulsing gradient overlay
4. **Custom Scrollbar**: Gradient-styled scrollbar
5. **Loading Spinner**: Rotating spark loader
6. **Toast Notifications**: Themed success/error messages

### Responsive Design

- ✅ Desktop (1920px+)
- ✅ Laptop (1024px - 1919px)
- ✅ Tablet (768px - 1023px)
- ✅ Mobile (320px - 767px)

## 🛠️ Development

### Available Scripts

```bash
# Install all dependencies
npm run install-all

# Run both frontend and backend
npm run dev

# Run backend only
npm run server

# Run frontend only
npm run client

# Build frontend for production
cd client && npm run build
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

### Port Already in Use
- Backend (5000): Change `PORT` in `.env`
- Frontend (3000): Change port in `client/vite.config.js`

### File Upload Not Working
- Check `uploads/` directory exists
- Verify file size limits (default: 10MB)
- Ensure correct file types

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing library
- MongoDB for the database
- All open-source contributors

---

**Built with ❤️ using React, Node.js, and MongoDB**

✨ **SPARK Notice Board System** - Illuminating Campus Communication! ⚡

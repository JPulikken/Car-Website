# Hyundai India Website

A production-ready car manufacturer website for Hyundai India built with modern web technologies.

## Tech Stack

### Frontend
- React with Vite
- TailwindCSS
- Framer Motion for animations
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB

## Project Structure

```
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── layouts/        # Layout components
│   │   ├── services/       # API services
│   │   └── assets/         # Static assets
│   └── package.json
│
├── backend/                 # Express backend
│   ├── controllers/        # Route controllers
│   ├── routes/            # API routes
│   ├── models/            # MongoDB models
│   ├── config/            # Configuration
│   └── server.js          # Entry point
│
└── README.md
```

## Features

- **Home Page**: Hero section, featured cars, EV showcase, technology highlights, customer reviews, newsletter
- **Cars Page**: Grid display with filters (category, fuel type, price range)
- **Car Details**: Specifications, features, variants, image gallery
- **Build & Price**: Car configurator with variant, color, and accessory selection
- **Compare Cars**: Side-by-side comparison of up to 3 cars
- **Book Test Drive**: Form with dealer selection
- **Dealers**: Search by city/state with dealer cards
- **About**: Company history and milestones
- **Contact**: Contact form
- **Admin Panel**: Dashboard, test drive management, car management

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will start on http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on http://localhost:3000

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/hyundai
PORT=5000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Deployment

### Frontend (Vercel)
1. Push your code to GitHub
2. Import project in Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy

### Backend (Render)
1. Push your code to GitHub
2. Create new Web Service in Render
3. Set root directory to `backend`
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variables

### Database (MongoDB Atlas)
1. Create a free account at MongoDB Atlas
2. Create a new cluster
3. Create a database user
4. Get connection string
5. Add to backend environment variables

## API Endpoints

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/:id` - Get car by ID
- `POST /api/cars` - Create car (admin)
- `PUT /api/cars/:id` - Update car (admin)
- `DELETE /api/cars/:id` - Delete car (admin)

### Dealers
- `GET /api/dealers` - Get all dealers
- `GET /api/dealers/cities` - Get unique cities
- `GET /api/dealers/states` - Get unique states
- `POST /api/dealers` - Create dealer (admin)

### Test Drives
- `POST /api/test-drives` - Book test drive
- `GET /api/test-drives` - Get all bookings (admin)
- `GET /api/test-drives/stats` - Get statistics (admin)

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/stats` - Get dashboard stats
- `POST /api/admin/seed` - Seed initial data

## Demo Credentials

- **Admin Username**: admin
- **Admin Password**: admin123

## License

This project is for demonstration purposes.


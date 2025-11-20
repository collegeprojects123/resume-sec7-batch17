# 📋 Feedback Management System

A modern, full-stack application for collecting, storing, and managing customer feedback with advanced filtering and analytics.

## Features

✨ **Core Features:**
- 📝 **Feedback Submission Form** - User-friendly form to collect structured feedback
- ⭐ **Star Rating System** - 1-5 star rating with visual feedback
- 🏷️ **Category Classification** - Organize feedback by category
- 💾 **Secure Storage** - MongoDB database for secure feedback storage
- 📊 **Advanced Dashboard** - View all feedback with real-time statistics
- 🔍 **Smart Filtering** - Filter feedback by rating, category, and date
- 📈 **Analytics** - Track average ratings and feedback distribution
- 🗑️ **Feedback Management** - Delete feedback with confirmation
- 📱 **Responsive Design** - Works seamlessly on all devices

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **CSS3** - Styling with animations
- **JavaScript ES6+** - Modern JavaScript

## Project Structure

```
msd/
├── backend/
│   ├── models/
│   │   └── Feedback.js          # Feedback schema
│   ├── routes/
│   │   ├── feedback.js          # Feedback API endpoints
│   │   ├── index.js
│   │   └── users.js
│   ├── app.js                   # Express app setup
│   ├── server.js                # Server entry point
│   ├── package.json
│   └── .env                     # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── FeedbackForm.jsx  # Form component
    │   │   ├── FeedbackForm.css  # Form styles
    │   │   ├── FeedbackList.jsx  # List component
    │   │   ├── FeedbackList.css  # List styles
    │   │   ├── App.jsx           # Main app component
    │   │   └── App.css           # App styles
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Database Schema

### Feedback Model

```javascript
{
  userName: String (required),
  userEmail: String (required, email format),
  userPhone: String (required),
  rating: Number (1-5, required),
  message: String (10-1000 characters, required),
  category: String (Product Quality, Customer Service, Delivery, Pricing, Other),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## API Endpoints

### Submit Feedback
- **POST** `/api/feedback/submit`
- Request body:
  ```json
  {
    "userName": "John Doe",
    "userEmail": "john@example.com",
    "userPhone": "+91-9876543210",
    "rating": 5,
    "message": "Great service and fast delivery!",
    "category": "Customer Service"
  }
  ```

### Get All Feedback
- **GET** `/api/feedback/all`
- Query parameters:
  - `rating` (optional): Filter by rating (1-5)
  - `category` (optional): Filter by category
  - `sortBy` (optional): `newest` (default) or `oldest`

### Get Feedback Statistics
- **GET** `/api/feedback/stats`
- Returns:
  ```json
  {
    "totalFeedback": 50,
    "averageRating": 4.5,
    "ratingDistribution": [
      { "_id": 5, "count": 25 },
      { "_id": 4, "count": 15 }
    ]
  }
  ```

### Get Single Feedback
- **GET** `/api/feedback/:id`

### Delete Feedback
- **DELETE** `/api/feedback/:id`

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with your MongoDB URI:
   ```
   MONGO_URI=mongodb://localhost:27017/msd
   PORT=3000
   ```

4. Start the backend server:
   ```bash
   npm run dev    # Development with nodemon
   npm start      # Production
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Usage

1. **Start MongoDB** - Ensure MongoDB is running on your system
2. **Start Backend** - Run backend server on port 3000
3. **Start Frontend** - Run frontend development server
4. **Access Application** - Open browser and go to `http://localhost:5173`

### Submitting Feedback

1. Click on "➕ Submit Feedback" tab
2. Fill in your details:
   - Full Name
   - Email Address
   - Phone Number
   - Select a category
   - Click stars to set rating (1-5)
   - Write your feedback message (10-1000 characters)
3. Click "Submit Feedback"
4. View confirmation message

### Viewing Feedback

1. Click on "📊 View Feedback" tab
2. View statistics (total feedbacks and average rating)
3. Filter feedback:
   - By rating (1-5 stars)
   - By category
   - Sort by newest/oldest
4. Click "Reset Filters" to clear all filters
5. Delete feedback with confirmation

## Features in Detail

### Form Validation
- All fields are required
- Email format validation
- Message length: 10-1000 characters
- Rating: 1-5 stars only
- Real-time character counter

### Filtering System
- **Filter by Rating**: View only feedbacks with specific rating
- **Filter by Category**: Filter by feedback category
- **Sort Options**: Newest first or oldest first
- **Reset Filters**: Clear all filters with one click

### Analytics Dashboard
- **Total Feedbacks**: Count of all feedbacks
- **Average Rating**: Calculated average of all ratings
- **Rating Distribution**: Visual breakdown of ratings

### Security Features
- Input validation on both frontend and backend
- Error handling and user-friendly messages
- Confirmation before deletion
- CORS enabled for secure API access

## Error Handling

The application includes comprehensive error handling:
- Form validation errors
- Server errors
- Network errors
- Database errors
- User-friendly error messages

## Styling & UI/UX

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Gradient Colors**: Purple/blue gradient theme
- **Smooth Animations**: Transitions and hover effects
- **Interactive Elements**: Star ratings, hover states
- **Accessibility**: Semantic HTML and proper labels

## Performance Optimization

- Lazy loading of components
- Efficient state management
- Minimal re-renders
- Optimized database queries
- Client-side filtering for better UX

## Future Enhancements

- Authentication & authorization
- User accounts and profiles
- Email notifications
- Advanced analytics and charts
- Export feedback to CSV/PDF
- Feedback responses
- Real-time notifications
- Admin dashboard
- Multi-language support

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGO_URI in .env file
- Verify MongoDB is accessible on the specified port

### CORS Error
- Backend CORS is enabled for all origins
- Check if backend is running on correct port (3000)
- Clear browser cache

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Use different port or kill process using port 5173

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue in the repository.

---

**Made with ❤️ by your development team**

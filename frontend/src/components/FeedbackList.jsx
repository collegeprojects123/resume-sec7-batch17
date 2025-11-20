import { useEffect, useState } from 'react';
import './FeedbackList.css';

function FeedbackList({ refreshTrigger }) {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRating, setSelectedRating] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchFeedback();
    fetchStats();
  }, [refreshTrigger, selectedRating, selectedCategory, sortBy]);

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedRating) params.append('rating', selectedRating);
      if (selectedCategory) params.append('category', selectedCategory);
      params.append('sortBy', sortBy === 'oldest' ? 'oldest' : 'newest');

      const response = await fetch(
        `http://localhost:3000/api/feedback/all?${params.toString()}`
      );
      const data = await response.json();

      if (data.success) {
        setFeedbackList(data.data);
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/feedback/stats');
      const data = await response.json();

      if (data.success) {
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleDeleteFeedback = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        const response = await fetch(`http://localhost:3000/api/feedback/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setFeedbackList(feedbackList.filter((item) => item._id !== id));
          alert('Feedback deleted successfully');
        }
      } catch (error) {
        console.error('Error deleting feedback:', error);
        alert('Failed to delete feedback');
      }
    }
  };

  const getRatingColor = (rating) => {
    if (rating <= 2) return '#e74c3c';
    if (rating <= 3) return '#f39c12';
    return '#27ae60';
  };

  return (
    <div className="feedback-list-container">
      <h2>All Feedback</h2>

      {/* Statistics Section */}
      {stats && (
        <div className="statistics-section">
          <div className="stat-card">
            <h3>Total Feedbacks</h3>
            <p className="stat-value">{stats.totalFeedback}</p>
          </div>
          <div className="stat-card">
            <h3>Average Rating</h3>
            <p className="stat-value">{stats.averageRating.toFixed(1)}/5</p>
          </div>
        </div>
      )}

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filter-group">
          <label htmlFor="ratingFilter">Filter by Rating:</label>
          <select
            id="ratingFilter"
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
          >
            <option value="">All Ratings</option>
            <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
            <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
            <option value="3">⭐⭐⭐ (3 Stars)</option>
            <option value="2">⭐⭐ (2 Stars)</option>
            <option value="1">⭐ (1 Star)</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="categoryFilter">Filter by Category:</label>
          <select
            id="categoryFilter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Product Quality">Product Quality</option>
            <option value="Customer Service">Customer Service</option>
            <option value="Delivery">Delivery</option>
            <option value="Pricing">Pricing</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sortBy">Sort by:</label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <button
          className="reset-btn"
          onClick={() => {
            setSelectedRating('');
            setSelectedCategory('');
            setSortBy('newest');
          }}
        >
          Reset Filters
        </button>
      </div>

      {/* Loading State */}
      {loading && <p className="loading">Loading feedbacks...</p>}

      {/* Feedback List */}
      {!loading && feedbackList.length === 0 ? (
        <p className="no-feedback">No feedback available</p>
      ) : (
        <div className="feedback-cards">
          {feedbackList.map((feedback) => (
            <div key={feedback._id} className="feedback-card">
              <div className="feedback-header">
                <div>
                  <h3>{feedback.userName}</h3>
                  <p className="feedback-email">{feedback.userEmail}</p>
                </div>
                <div className="feedback-rating" style={{ color: getRatingColor(feedback.rating) }}>
                  {'★'.repeat(feedback.rating)}{'☆'.repeat(5 - feedback.rating)}
                  <span className="rating-number">{feedback.rating}/5</span>
                </div>
              </div>

              <div className="feedback-meta">
                <span className="category-badge">{feedback.category}</span>
                <span className="phone">{feedback.userPhone}</span>
                <span className="date">
                  {new Date(feedback.createdAt).toLocaleDateString()}
                </span>
              </div>

              <p className="feedback-message">{feedback.message}</p>

              <button
                className="delete-btn"
                onClick={() => handleDeleteFeedback(feedback._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FeedbackList;

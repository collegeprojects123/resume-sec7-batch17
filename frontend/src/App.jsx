import { useState } from 'react'
import FeedbackForm from './components/FeedbackForm'
import FeedbackList from './components/FeedbackList'
import './App.css'

function App() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [activeTab, setActiveTab] = useState('form')

  const handleFeedbackSubmit = () => {
    // Trigger refresh of feedback list
    setRefreshKey(prev => prev + 1)
    // Switch to view feedback tab
    setActiveTab('list')
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📋 Feedback Management System</h1>
        <p>Collect and manage customer feedback efficiently</p>
      </header>

      <nav className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
        >
          ➕ Submit Feedback
        </button>
        <button
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          📊 View Feedback
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'form' && (
          <FeedbackForm onFeedbackSubmit={handleFeedbackSubmit} />
        )}
        {activeTab === 'list' && (
          <FeedbackList refreshTrigger={refreshKey} />
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Feedback Management System. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App

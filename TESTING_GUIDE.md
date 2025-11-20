# 🧪 Testing Guide - Feedback Management System

## Pre-Testing Checklist

- [ ] MongoDB is running (`mongod`)
- [ ] Backend server is running (`npm run dev` in backend folder)
- [ ] Frontend server is running (`npm run dev` in frontend folder)
- [ ] Browser is open to `http://localhost:5173`
- [ ] Browser DevTools are open (F12) for debugging

## Test Cases

### 1️⃣ Form Validation Tests

#### Test 1.1: Submit Empty Form
**Steps:**
1. Click "➕ Submit Feedback" tab
2. Don't fill any fields
3. Click "Submit Feedback" button

**Expected Result:**
- Form shows HTML5 validation errors
- Button doesn't submit
- Error messages like "Please fill out this field"

#### Test 1.2: Invalid Email Format
**Steps:**
1. Go to Submit Feedback tab
2. Fill name, phone, message
3. Enter invalid email (e.g., "notanemail")
4. Click Submit

**Expected Result:**
- Email field shows error
- Form doesn't submit

#### Test 1.3: Message Too Short
**Steps:**
1. Fill all fields
2. Enter message with less than 10 characters
3. Click Submit

**Expected Result:**
- Error message appears
- Form doesn't submit
- Character counter shows red

#### Test 1.4: Message Too Long
**Steps:**
1. Try to paste text longer than 1000 characters
2. Check character counter

**Expected Result:**
- Text field prevents input beyond 1000
- Counter shows "1000/1000"

#### Test 1.5: Valid Submission
**Steps:**
1. Fill all fields with valid data:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Phone: "9876543210"
   - Rating: 5 stars
   - Category: "Product Quality"
   - Message: "Great product quality and excellent packaging!"
2. Click "Submit Feedback"

**Expected Result:**
- ✅ Green success message appears
- Form clears all fields
- Auto-switches to "View Feedback" tab
- New feedback appears in the list

---

### 2️⃣ Star Rating Tests

#### Test 2.1: Interactive Star Selection
**Steps:**
1. Go to Submit Feedback tab
2. Click on 2nd star

**Expected Result:**
- First 2 stars are gold/highlighted
- Last 3 stars are gray
- Shows "2/5" next to stars

#### Test 2.2: All Star Ratings
**Steps:**
1. Click each star (1, 2, 3, 4, 5)
2. Check visual feedback

**Expected Result:**
- Stars light up based on selection
- Rating value updates: "X/5"
- Hover effect on stars
- Scale animation on hover

#### Test 2.3: Rating Persistence
**Steps:**
1. Select 4 stars
2. Fill other fields
3. Submit
4. Check feedback in View tab

**Expected Result:**
- Submitted feedback shows 4 stars: ⭐⭐⭐⭐

---

### 3️⃣ Filter Tests

#### Test 3.1: Filter by Rating
**Steps:**
1. Submit feedbacks with ratings: 5, 4, 3, 5, 2
2. Go to "View Feedback" tab
3. Select "5 Stars" filter
4. Click filter button

**Expected Result:**
- Only 5-star feedbacks display (2 cards)
- Other ratings hidden
- Filter badge shows active

#### Test 3.2: Filter by Category
**Steps:**
1. Submit feedbacks with different categories
2. Select "Customer Service" filter

**Expected Result:**
- Only "Customer Service" feedbacks show
- Other categories hidden

#### Test 3.3: Multiple Filters
**Steps:**
1. Select Rating: 4 stars
2. Select Category: "Delivery"
3. Apply both

**Expected Result:**
- Shows only feedbacks with 4 stars AND Delivery category
- Count updates

#### Test 3.4: Reset Filters
**Steps:**
1. Apply any filters
2. Click "Reset Filters" button

**Expected Result:**
- All filters clear
- All feedbacks display
- Drop-downs return to "All" option
- Sort returns to "Newest"

---

### 4️⃣ Sorting Tests

#### Test 4.1: Sort by Newest
**Steps:**
1. Submit 3 feedbacks with 1 second delay between each
2. Ensure "Newest First" is selected
3. Check order

**Expected Result:**
- Most recent feedback appears first
- Dates in descending order

#### Test 4.2: Sort by Oldest
**Steps:**
1. Change sort to "Oldest First"
2. Check order

**Expected Result:**
- Oldest feedback appears first
- Dates in ascending order

#### Test 4.3: Sort with Filter
**Steps:**
1. Filter by rating 4
2. Change sort to oldest

**Expected Result:**
- Filtered results (rating 4) sorted by oldest first

---

### 5️⃣ Statistics Tests

#### Test 5.1: Total Feedback Count
**Steps:**
1. Go to View Feedback tab
2. Check "Total Feedbacks" card
3. Submit a new feedback
4. Refresh browser

**Expected Result:**
- Count increases by 1
- Updates correctly

#### Test 5.2: Average Rating Calculation
**Steps:**
1. Submit feedbacks with ratings: 5, 4, 3, 5
2. Check average rating
3. Manual calculation: (5+4+3+5)/4 = 4.25

**Expected Result:**
- Shows "4.3/5" (rounded to 1 decimal)
- Updates when new feedback submitted

#### Test 5.3: Statistics Persistence
**Steps:**
1. Close tab and reopen
2. Visit View Feedback again

**Expected Result:**
- Statistics remain same
- Data persists in MongoDB

---

### 6️⃣ UI/UX Tests

#### Test 6.1: Form Animations
**Steps:**
1. Hover over submit button
2. Check star hover effects
3. Focus on input fields

**Expected Result:**
- Smooth transitions
- Hover effects visible
- Focus states clear
- No jarring animations

#### Test 6.2: Loading States
**Steps:**
1. Submit feedback (watch submit button)
2. Go to View Feedback (watch loading message)

**Expected Result:**
- Button shows "Submitting..." during submission
- List shows "Loading feedbacks..." while fetching
- States clear when complete

#### Test 6.3: Error Messages
**Steps:**
1. Try to submit form with validation error
2. Check message styling

**Expected Result:**
- Error shows in red alert box
- Message is clear and helpful
- Success shows in green

#### Test 6.4: Responsive Design
**Steps:**
1. Resize browser window to 768px width
2. Check mobile view
3. Further resize to 480px

**Expected Result:**
- Layout adapts
- Elements stack properly
- No horizontal scroll
- Buttons remain clickable
- Text remains readable

---

### 7️⃣ Delete Tests

#### Test 7.1: Delete Feedback
**Steps:**
1. Create a feedback entry
2. Go to View Feedback
3. Scroll to feedback card
4. Click Delete button

**Expected Result:**
- Confirmation dialog appears
- Asks "Are you sure you want to delete this feedback?"

#### Test 7.2: Confirm Delete
**Steps:**
1. Click "OK" in confirmation

**Expected Result:**
- Feedback card disappears
- Toast message: "Feedback deleted successfully"
- Count in statistics decreases by 1

#### Test 7.3: Cancel Delete
**Steps:**
1. Click Delete on any feedback
2. Click "Cancel" in confirmation

**Expected Result:**
- Feedback remains
- Dialog closes
- No changes

---

### 8️⃣ Performance Tests

#### Test 8.1: Multiple Submissions
**Steps:**
1. Submit 10 feedbacks rapidly
2. Check View Feedback tab

**Expected Result:**
- All appear in list
- No data loss
- No UI freezing

#### Test 8.2: Large Message
**Steps:**
1. Submit feedback with 950 character message

**Expected Result:**
- Message stores completely
- Displays without truncation

#### Test 8.3: Filter Performance
**Steps:**
1. Submit 20 feedbacks with mix of ratings
2. Apply rating filter

**Expected Result:**
- Filters quickly
- No lag
- Results appear immediately

---

### 9️⃣ Browser Compatibility Tests

**Test in different browsers:**
- [ ] Chrome 90+
- [ ] Firefox 88+
- [ ] Safari 14+
- [ ] Edge 90+

**Check for:**
- Form renders correctly
- Stars display properly
- Filters work
- Animations smooth
- No console errors

---

### 🔟 Database Tests

#### Test 10.1: Data Persistence
**Steps:**
1. Submit feedback
2. Close browser completely
3. Reopen and go to View Feedback

**Expected Result:**
- Feedback still exists
- Data saved in MongoDB

#### Test 10.2: Multiple Feedbacks
**Steps:**
1. Submit 50 feedbacks

**Expected Result:**
- All feedbacks load
- No performance issues
- Database can handle volume

---

## Sample Test Data

Use this data to test the application:

```javascript
// Test Feedback Set 1 - Mixed Ratings
[
  {
    name: "Priya Singh",
    email: "priya@example.com",
    phone: "9876543210",
    rating: 5,
    message: "Excellent service! Very professional team and fast delivery. Highly recommended!",
    category: "Customer Service"
  },
  {
    name: "Raj Kumar",
    email: "raj@example.com",
    phone: "9123456789",
    rating: 4,
    message: "Good product quality but delivery took a bit longer than expected.",
    category: "Delivery"
  },
  {
    name: "Anjali Patel",
    email: "anjali@example.com",
    phone: "9988776655",
    rating: 3,
    message: "Average experience. Product is okay but could have better packaging.",
    category: "Product Quality"
  },
  {
    name: "Vikram Singh",
    email: "vikram@example.com",
    phone: "9876543211",
    rating: 5,
    message: "Amazing! Best purchase I made this year. Perfect quality and great customer support!",
    category: "Product Quality"
  },
  {
    name: "Neha Gupta",
    email: "neha@example.com",
    phone: "9123456788",
    rating: 2,
    message: "Disappointed with the product quality. Not what I expected from your description.",
    category: "Product Quality"
  }
]
```

---

## Automated Testing Script (Optional)

```javascript
// Save as test.js and run with: node test.js

const BASE_URL = 'http://localhost:3000/api/feedback';

// Test data
const testFeedback = {
  userName: "Test User " + Date.now(),
  userEmail: `test${Date.now()}@example.com`,
  userPhone: "9876543210",
  rating: 5,
  message: "This is a test feedback to verify the API is working correctly.",
  category: "Product Quality"
};

// Test 1: Submit Feedback
console.log("🧪 Test 1: Submit Feedback");
fetch(`${BASE_URL}/submit`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(testFeedback)
})
.then(res => res.json())
.then(data => {
  console.log("✅ Success:", data.success ? "PASS" : "FAIL");
  console.log("📝 ID:", data.data._id);
  
  // Test 2: Get All
  console.log("\n🧪 Test 2: Get All Feedback");
  return fetch(`${BASE_URL}/all`);
})
.then(res => res.json())
.then(data => {
  console.log("✅ Count:", data.count > 0 ? "PASS" : "FAIL");
  
  // Test 3: Get Stats
  console.log("\n🧪 Test 3: Get Statistics");
  return fetch(`${BASE_URL}/stats`);
})
.then(res => res.json())
.then(data => {
  console.log("✅ Total:", data.totalFeedback > 0 ? "PASS" : "FAIL");
  console.log("⭐ Average:", data.averageRating.toFixed(1));
})
.catch(err => console.error("❌ Error:", err));
```

---

## Known Issues & Workarounds

| Issue | Cause | Fix |
|-------|-------|-----|
| MongoDB connection refused | MongoDB not running | Start mongod service |
| CORS errors | Backend not running | Start backend on port 3000 |
| Feedbacks not showing | Query failed | Check browser console for errors |
| Form doesn't submit | Validation failed | Check all fields are filled correctly |
| Delete not working | Backend error | Check MongoDB connection |

---

## Debugging Tips

1. **Open DevTools** (F12)
2. **Check Console** for JavaScript errors
3. **Check Network** tab to see API calls
4. **Use Filters** in Network to see only XHR/Fetch
5. **Check Response** to see if API returned data
6. **Use Breakpoints** to step through code

---

## Test Coverage Checklist

- [ ] Form validation
- [ ] Star rating
- [ ] Filter by rating
- [ ] Filter by category
- [ ] Sort features
- [ ] Statistics
- [ ] Delete functionality
- [ ] UI responsiveness
- [ ] Cross-browser compatibility
- [ ] Error handling
- [ ] Data persistence
- [ ] Performance

---

**Happy Testing! 🎉**

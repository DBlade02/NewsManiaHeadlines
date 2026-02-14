# NewsMania Headlines

A modern news aggregation web application that displays the latest headlines from various categories with features like bookmarks, user authentication, and news polls.

## 🚀 Features

- ✅ User Authentication (Sign up / Login)
- ✅ Browse news by categories (General, Sports, Technology, Politics, Defence, Entertainment)
- ✅ Search news articles
- ✅ Bookmark favorite articles
- ✅ User profile management
- ✅ Interactive news polls
- ✅ Responsive design
- ✅ Share articles via WhatsApp

## 📋 Prerequisites

Before running this application, you need:

1. A web browser (Chrome, Firefox, Safari, or Edge)
2. A NewsAPI key (free tier available)
3. A local web server (optional but recommended)

## 🔧 Setup Instructions

### Step 1: Get Your NewsAPI Key

1. Visit [NewsAPI.org](https://newsapi.org/)
2. Click "Get API Key" and create a free account
3. Copy your API key

### Step 2: Configure the Application

1. Open `config.js` in your project folder
2. Replace `YOUR_API_KEY_HERE` with your actual NewsAPI key:

```javascript
API_KEY: "your-actual-api-key-here",
```

### Step 3: Set Up Backend (Optional - for authentication)

The application includes authentication features that require a backend server. If you don't have a backend:

**Option A: Use without authentication**
- Simply skip the login and go directly to `index.html`
- Comment out the login check if needed

**Option B: Set up a simple backend**
- The app expects endpoints at `http://localhost:8080/api/users/signup` and `/login`
- You can use Node.js with Express to create these endpoints

## 📱 How to Run

### Method 1: Using a Local Web Server (Recommended)

**Using Python:**
```bash
# Python 3
cd NewsMania-Headlines-main
python -m http.server 8000

# Then open: http://localhost:8000
```

**Using Node.js (http-server):**
```bash
npx http-server NewsMania-Headlines-main -p 8000

# Then open: http://localhost:8000
```

**Using VS Code Live Server:**
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Method 2: Direct File Opening (Not Recommended)

You can double-click `index.html` to open it directly in your browser, but some features may not work due to CORS restrictions.

## 🎯 Using the Application

### 1. Authentication (Optional)
- Open `auth.html`
- Sign up with your details or login if you already have an account
- You'll be redirected to the main news page

### 2. Browse News
- Click category buttons (General, Sports, Technology, etc.) to filter news
- Scroll down for infinite scrolling to load more articles
- Use the search bar to find specific topics

### 3. Bookmark Articles
- Click the "Bookmark" button on any article to save it
- Access bookmarks from your profile page

### 4. Profile Management
- Click your profile icon in the top-right corner
- Select "Profile" to update your information
- View and manage your bookmarked articles

### 5. News Polls
- Click "News Poll" from the profile dropdown
- Test your knowledge with current affairs questions
- Click "Next Poll" to try another question

## 📁 Project Structure

```
NewsMania-Headlines-main/
├── index.html          # Main news page
├── auth.html           # Login/Signup page
├── profile.html        # User profile page
├── poll.html           # News poll quiz page
├── config.js           # Configuration file (API settings)
├── script.js           # Main JavaScript (news fetching)
├── auth.js             # Authentication logic
├── profile.js          # Profile management
├── newsPoll.js         # Poll questions data
├── style.css           # Main stylesheet
├── auth.css            # Authentication page styles
├── profile.css         # Profile page styles
├── news-logo.avif      # Logo image
├── user-profile.avif   # Default profile picture
├── placeholder.png     # Placeholder for missing images
└── README.md           # This file
```

## ⚙️ Configuration Options

Edit `config.js` to customize:

```javascript
settings: {
  pageSize: 10,              // Number of articles per page
  defaultCountry: "us",      // Default country for news
  scrollThreshold: 0.5       // Infinite scroll trigger point
}
```

## 🔒 Security Notes

⚠️ **Important Security Information:**

1. **Never commit your API key to Git:**
   - Add `config.js` to `.gitignore`
   - Use environment variables in production

2. **Production Deployment:**
   - Move API calls to a backend server
   - Never expose API keys in client-side code
   - The current setup is for development only

3. **HTTPS Required:**
   - Use HTTPS in production to protect user data
   - localStorage data is not encrypted

## 🐛 Troubleshooting

### News Not Loading
- Check if you've added your API key in `config.js`
- Verify you're running on a local server (not file://)
- Check browser console for errors
- Ensure you haven't exceeded NewsAPI rate limits (100 requests/day on free tier)

### Authentication Not Working
- Ensure your backend server is running on `http://localhost:8080`
- Check that signup/login endpoints are properly configured
- Verify CORS settings on your backend

### Bookmarks Not Saving
- Check if localStorage is enabled in your browser
- Clear your browser cache and try again
- Check browser console for errors

### Images Not Displaying
- Some news sources may not provide images
- Fallback placeholder image is used when unavailable
- Check your internet connection

## 📝 API Limits

NewsAPI Free Tier Limits:
- 100 requests per day
- Headlines from the last 24 hours only
- Development use only

Consider upgrading to a paid plan for production use.

## 🌐 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE11 not supported

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit improvements!

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review browser console for errors
3. Ensure all prerequisites are met

---

**Enjoy reading the latest news with NewsMania Headlines! 📰**

# 🛍️ ShopZone – Day 14 Task 2

## Aesthetic CSS Micro-effects – E-commerce Product Catalogue

ShopZone is a responsive and interactive e-commerce product catalogue built using **HTML5, CSS3, Vanilla JavaScript, Vite and the Rick and Morty REST API**.

The application asynchronously fetches character data from a public API and processes the data into a large catalogue containing **10,000 records** for performance testing.

Day 14 Task 2 improves the catalogue with **aesthetic CSS micro-effects, loading transitions, skeleton screens, toast notifications and interactive UI feedback**.

---

## 🚀 Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Rick and Morty API
- Vite
- Vitest
- GitHub Actions

---

## ✨ Day 14 Task 2 Features

- Asynchronous API data fetching
- Rick and Morty public REST API
- Fetches all available character records
- Processes records into 10,000 records
- Real-time search
- Status filtering
- Species filtering
- Sorting
- Pagination
- Dynamic product/character cards
- API record count
- Processed record count
- Fetch performance timing
- Render performance timing
- Loading overlay
- Loading progress messages
- Skeleton loading cards
- Shimmer loading animation
- Custom toast notifications
- Success notifications
- Error notifications
- Warning notifications
- Product card hover effects
- Image hover animations
- Pagination micro-interactions
- Smooth scrolling
- Empty state
- Input validation
- Safe DOM rendering
- Safe HTTPS image validation
- Responsive design
- Lazy-loaded images
- Accessibility support
- Reduced-motion support

---

## 🎨 Aesthetic CSS Micro-effects

The catalogue includes subtle visual effects to improve the user experience.

### Loading Effects

- Animated loading overlay
- Loading spinner
- Skeleton cards
- Shimmer animation
- Dynamic loading progress messages

### Product Card Effects

- Card hover lift
- Smooth border transition
- Image scaling
- Image reveal animation
- Content hover movement

### Pagination Effects

- Hover animation
- Active page styling
- Button interaction feedback
- Smooth scrolling

### Toast Notifications

Custom toast notifications are displayed for:

- Successful catalogue loading
- Empty search results
- API errors
- Pagination actions

---

## 📊 Performance

The application displays:

- **API Records** – Number of records received from the API
- **Processed Records** – 10,000 records used for performance testing
- **Fetch Time** – Time taken to fetch API data
- **Render Time** – Time taken to render catalogue data

The application is designed to handle **10,000 processed records** efficiently using:

- Pagination
- DocumentFragment
- Lazy-loaded images
- Client-side filtering
- Efficient DOM rendering

---

## 🔐 Security Considerations

- No API key or secret is required.
- User search input is length-limited.
- Dynamic content uses safe DOM methods such as `textContent`.
- Image URLs are accepted only when using HTTPS.
- Environment-based configuration is used.
- No sensitive API credentials are stored.
- No `eval()` or dynamically executed code is used.

---

## ♿ Accessibility

The project includes:

- Semantic HTML
- Accessible form controls
- ARIA attributes
- Keyboard-friendly controls
- Lazy-loaded images
- Accessible toast notifications
- Reduced-motion support

Users who prefer reduced motion receive simplified animations.

---

## 🧪 Testing

Vitest is used for automated testing.

Tests cover:

- API character normalization
- 10,000-record dataset generation
- Empty API data handling
- Search input length validation
- Non-string input handling
- Search input trimming and lowercase conversion

Run tests with:

```bash
npm test
🏗️ Production Build
The production build was verified successfully using:
npm run build

The optimized production files are generated inside the dist directory.
⚙️ Configuration
Application settings are maintained outside the main JavaScript logic using environment variables.
VITE_API_BASE_URL=https://rickandmortyapi.com/api
VITE_TARGET_RECORDS=10000
VITE_RECORDS_PER_PAGE=12
VITE_MAX_SEARCH_LENGTH=100

🚀 Run the Project
Install dependencies:
npm install

Start the development server:
npm run dev

Run automated tests:
npm test

Create production build:
npm run build

📁 Project Structure
ecommerce-product-catalogue/
│
├── index.html
├── style.css
├── script.js
├── api.js
├── config.js
├── .env
├── .gitignore
├── package.json
├── README.md
│
├── tests/
│   └── api.test.js
│
└── .github/
    └── workflows/
        └── test.yml

🔄 Application Flow
User Opens Website
        ↓
Loading Overlay
        ↓
Fetch Rick and Morty API
        ↓
Normalize API Records
        ↓
Create 10,000 Records
        ↓
Prepare Filters
        ↓
Render Catalogue
        ↓
Search / Filter / Sort
        ↓
Pagination
        ↓
Toast Feedback

⚖️ Trade-offs
Advantages
- Lightweight Vanilla JavaScript
- No framework dependency
- No API key required
- Responsive interface
- Efficient pagination
- Reusable API functions
- User-friendly feedback
- Accessible animations
- Easy to maintain
Trade-offs
- The public API contains fewer unique characters than 10,000.
- The application creates a 10,000-record processed dataset using API-derived records.
- The 10,000 records are used for performance and large-dataset testing.
- Client-side filtering keeps the processed dataset in browser memory.
- CSS animations add a small amount of rendering work.
📝 Design Notes
The micro-effects were designed to improve usability without distracting the user.

The design follows these principles:
- Keep animations short and subtle.
- Provide visual feedback for important actions.
- Avoid excessive notifications.
- Maintain readable content.
- Preserve accessibility.
- Prefer CSS transitions where possible.
- Avoid unnecessary JavaScript animations.
- Keep large-dataset rendering efficient.
📌 Day 14 Task 2 Summary
Day 14 Task 2 upgraded the ShopZone e-commerce product catalogue with aesthetic CSS micro-effects and interactive user feedback while maintaining the 10,000-record performance requirement.

The final application includes:
- Asynchronous API processing
- Loading transitions
- Skeleton loading
- Toast notifications
- Product card micro-interactions
- Search and filtering
- Sorting
- Pagination
- Performance monitoring
- Security checks
- Automated testing
- Production build support
- Responsive design
- Accessibility support
Final Status
10,000 records handled successfully
6 / 6 tests passed
Production build successful
Day 14 Task 2 completed
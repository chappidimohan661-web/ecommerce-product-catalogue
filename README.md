# 🛍️ ShopZone – Day 15 Task

## Vite Configuration Environments – E-commerce Product Catalogue

ShopZone is a responsive and interactive e-commerce product catalogue built using **HTML5, CSS3, Vanilla JavaScript, Vite and the Rick and Morty REST API**.

Day 15 upgrades the application with **Vite configuration environments, absolute imports, build optimization, asset processing and 15,000-record performance testing**.

---

## 🚀 Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Rick and Morty REST API
- Vite
- Vitest
- GitHub Actions

---

## ✨ Day 15 Features

- Asynchronous API data fetching
- Rick and Morty public REST API
- Processes 15,000 catalogue records
- Real-time search
- Status filtering
- Species filtering
- Sorting
- Pagination
- Dynamic catalogue cards
- API record count
- Processed record count
- Fetch performance timing
- Render performance timing
- Loading overlay
- Skeleton loading
- Toast notifications
- CSS micro-interactions
- Responsive design
- Input validation
- Error handling
- Edge-case handling
- Safe DOM rendering
- HTTPS image validation
- Accessibility support
- Reduced-motion support

---

## ⚙️ Vite Configuration

Day 15 introduces a dedicated `vite.config.js` file.

The configuration provides:

- Absolute import aliases
- Production build configuration
- ES2020 build target
- ESBuild minification
- Optimized asset filenames
- Hashed JavaScript chunks
- Hashed asset files
- Chunk size warning configuration
- Development server configuration

---

## 📦 Absolute Imports

The project uses Vite aliases to simplify module imports.

Examples:

```javascript
import { CONFIG } from "@config";
import {
    fetchAllCharacters,
    normalizeCharacter,
    createStressDataset,
    getSafeSearchValue
} from "@api";

This avoids repeatedly using relative paths such as:
./config.js
./api.js

🌍 Environment Configuration
Project settings are maintained outside the main JavaScript logic using .env.
VITE_API_BASE_URL=https://rickandmortyapi.com/api
VITE_TARGET_RECORDS=15000
VITE_RECORDS_PER_PAGE=12
VITE_MAX_SEARCH_LENGTH=100

The target dataset size can therefore be changed without modifying the main application logic.
📊 15,000 Record Performance
The application is configured to process:

15,000 records

The performance dashboard displays:
- API Records
- Processed Records
- Fetch Time
- Render Time
The application uses:
- Pagination
- DocumentFragment
- Lazy-loaded images
- Efficient filtering
- Client-side processing
to handle the large dataset efficiently.
🎨 User Interface
The catalogue includes:
Loading Effects
- Loading overlay
- Animated spinner
- Skeleton cards
- Shimmer animation
- Loading progress messages
Product Card Effects
- Hover lift
- Image scaling
- Image reveal
- Smooth transitions
Toast Notifications
- Success messages
- Error messages
- Warning messages
- Pagination feedback
🔐 Security
The project includes:
- No API keys or secrets
- Search input length validation
- Safe DOM manipulation using textContent
- HTTPS image URL validation
- Environment-based configuration
- No eval()
- No dynamically executed code
- No sensitive credentials stored in the project
♿ Accessibility
Accessibility features include:
- Semantic HTML
- Accessible form controls
- ARIA attributes
- Keyboard-friendly controls
- Accessible toast notifications
- Lazy-loaded images
- Reduced-motion support
🧪 Testing
Vitest is used for automated testing.

Tests cover:
- API character normalization
- 15,000-record dataset generation
- Empty API data handling
- Search input length validation
- Non-string input handling
- Search input trimming
- Lowercase search conversion
- Large dataset validation
Final Test Result
7 / 7 tests passed

Run tests:
npm test

🏗️ Production Build
The production build was verified successfully using:
npm run build

The Vite production build generates optimized files inside the dist directory.

Build optimization includes:
- ESBuild minification
- ES2020 target
- Hashed assets
- Optimized JavaScript output
- Production-ready asset processing
🚀 Run the Project
Install dependencies:
npm install

Start development server:
npm run dev

Run tests:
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
├── vite.config.js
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
Vite Development / Production Environment
        ↓
Loading Overlay
        ↓
Fetch Rick and Morty API
        ↓
Normalize API Records
        ↓
Create 15,000 Records
        ↓
Prepare Filters
        ↓
Render Catalogue
        ↓
Search / Filter / Sort
        ↓
Pagination
        ↓
Performance Measurement
        ↓
Toast Feedback

⚖️ Trade-offs
Advantages
- Vite-based development workflow
- Absolute imports
- Optimized production build
- Environment-based configuration
- 15,000-record performance testing
- Responsive interface
- Reusable API functions
- Automated tests
- Easy maintenance
Trade-offs
- The public API contains fewer unique characters than 15,000.
- API-derived records are reused to create the 15,000-record stress dataset.
- Client-side filtering keeps records in browser memory.
- Large datasets require additional browser memory.
- CSS animations add a small amount of rendering work.
📝 Design Notes
The project keeps configuration separate from application logic.

The interface uses subtle animations to provide feedback without distracting users.

The Day 15 design focuses on:
- Clean module structure
- Reusable imports
- Environment-based settings
- Efficient rendering
- Production optimization
- Accessibility
- Security
- Maintainability
📌 Day 15 Summary
Day 15 upgraded the ShopZone e-commerce product catalogue with Vite configuration environments, absolute imports, build optimization, asset processing and 15,000-record performance testing.
Final Status
15,000 records handled successfully
7 / 7 tests passed
Production build successful
Vite configuration implemented
Absolute imports implemented
Environment configuration implemented
Day 15 Task completed successfully
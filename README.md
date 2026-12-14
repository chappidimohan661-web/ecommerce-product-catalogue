# 🛍️ ShopZone – Day 15 Tasks

## E-commerce Product Catalogue

ShopZone is a responsive and interactive e-commerce product catalogue built using **HTML5, CSS3, Vanilla JavaScript, Vite, Vitest and the Rick and Morty REST API**.

Day 15 upgrades the application with **Vite configuration environments, absolute imports, production build optimization, mobile-first responsive layouts, touch-friendly interactions and 15,000-record performance testing**.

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

# 📌 Day 15 Task 1

## Vite Configuration Environments

Day 15 Task 1 focuses on Vite configuration, environment-based settings, absolute imports, build optimization and large dataset processing.

### ✨ Task 1 Features

- Asynchronous API data fetching
- Rick and Morty public REST API
- 15,000-record processing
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
- Input validation
- Error handling
- Edge-case handling
- Safe DOM rendering
- HTTPS image validation
- Accessibility support
- Reduced-motion support

---

## ⚙️ Vite Configuration

The project includes a dedicated `vite.config.js`.

The configuration provides:

- Absolute import aliases
- ES2020 build target
- ESBuild minification
- Production build optimization
- Hashed JavaScript files
- Hashed asset files
- Optimized asset processing
- Chunk size warning configuration
- Development server configuration

---

## 📦 Absolute Imports

Vite aliases are used to simplify module imports.

```javascript
import { CONFIG } from "@config";

import {
    fetchAllCharacters,
    normalizeCharacter,
    createStressDataset,
    getSafeSearchValue
} from "@api";
.
📱 Day 15 Task 2
Mobile Breakpoint Layouts
Day 15 Task 2 focuses on creating a mobile-first responsive catalogue with breakpoint-based layouts and touch-friendly interactions.

The layout starts from a mobile design and progressively expands for tablets, desktops and large desktop screens.
📐 Mobile-First Breakpoints
The application uses the following responsive breakpoints:
Mobile
Default layout:
- Single-column product grid
- Single-column dashboard
- Single-column controls
- Mobile-friendly header
- Touch-friendly buttons
- Responsive cards
- Comfortable spacing
Tablet
Breakpoint:
@media (min-width: 600px)

Tablet layout provides:
- Two-column dashboard
- Two-column product grid
- Two-column controls
- Improved header layout
- Two-column information cards
Desktop
Breakpoint:
@media (min-width: 900px)

Desktop layout provides:
- Two-column hero section
- Four-column dashboard
- Four-column controls
- Three-column product grid
- Four-column information section
Large Desktop
Breakpoint:
@media (min-width: 1200px)

Large screens provide:
- Four-column product grid
- Increased content spacing
- Better use of available screen width
👆 Touch Interaction Support
The application adapts desktop hover effects for touch devices.

Touch devices use:
@media (hover: none) and (pointer: coarse)

Touch adaptations include:
- Removal of hover-only transformations
- Touch feedback on product cards
- Touch feedback on buttons
- Touch-friendly pagination
- Minimum 44px interactive controls
- touch-action: manipulation
This prevents mobile users from depending on hover interactions.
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
- Efficient client-side processing
- Reusable API functions
- Dynamic rendering
- Lazy-loaded images
- Search filtering
- Status filtering
- Species filtering
- Sorting
The public API provides fewer unique character records than 15,000. Therefore, API records are used as the source dataset and expanded into a 15,000-record stress-testing dataset.
🎨 User Interface
Loading Effects
The application includes:
- Loading overlay
- Animated spinner
- Skeleton cards
- Shimmer animation
- Loading progress messages
Product Card Effects
The catalogue includes:
- Hover lift on supported devices
- Touch feedback on mobile devices
- Image scaling
- Image reveal
- Smooth transitions
- Responsive card layouts
Toast Notifications
Toast messages provide:
- Success feedback
- Error feedback
- Warning feedback
- Pagination feedback
- API loading feedback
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
- API error handling
- Input validation
♿ Accessibility
Accessibility features include:
- Semantic HTML
- Accessible form controls
- ARIA attributes
- Keyboard-friendly controls
- Accessible toast notifications
- Lazy-loaded images
- Reduced-motion support
- Touch-friendly controls
- Responsive layouts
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
Responsive Layout
        ↓
Touch / Desktop Interaction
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
- Mobile-first responsive design
- Tablet and desktop breakpoints
- Touch-friendly interactions
- Reusable API functions
- Automated tests
- Easy maintenance
- Accessibility support
Trade-offs
- The public API contains fewer unique characters than 15,000.
- API-derived records are reused to create the 15,000-record stress dataset.
- Client-side filtering keeps records in browser memory.
- Large datasets require additional browser memory.
- CSS animations add a small amount of rendering work.
- Touch devices cannot use hover interactions, so touch feedback is provided instead.
📝 Design Notes
The project keeps configuration separate from application logic.

The interface uses subtle animations to provide feedback without distracting users.

The Day 15 implementation focuses on:
- Clean module structure
- Reusable imports
- Environment-based settings
- Efficient rendering
- Production optimization
- Mobile-first CSS
- Responsive breakpoints
- Touch-friendly interaction
- Accessibility
- Security
- Maintainability
📌 Day 15 Final Summary
Day 15 upgraded the ShopZone e-commerce product catalogue with:
- Vite configuration environments
- Absolute imports
- Production build optimization
- Asset processing
- Environment-based settings
- 15,000-record performance testing
- Mobile-first CSS
- Responsive breakpoint layouts
- Touch-friendly interactions
- Desktop hover adaptations
- Search and filtering
- Sorting and pagination
- Loading and skeleton effects
- Toast notifications
- Input validation
- Error handling
- Security checks
- Accessibility support
- Automated testing
Final Status
- ✅ 15,000 records handled successfully
- ✅ 7 / 7 tests passed
- ✅ Production build successful
- ✅ Vite configuration implemented
- ✅ Absolute imports implemented
- ✅ Environment configuration implemented
- ✅ Mobile-first layout implemented
- ✅ Responsive breakpoints implemented
- ✅ Touch interaction support implemented
- ✅ Day 15 Task 1 completed
- ✅ Day 15 Task 2 completed
# 🛍️ ShopZone – Day 15 & Day 16 Tasks

## E-commerce Product Catalogue

ShopZone is a responsive, interactive and accessible e-commerce product catalogue built using **HTML5, CSS3, Vanilla JavaScript, Vite, Vitest and the Rick and Morty REST API**.

Day 15 upgraded the application with **Vite configuration environments, absolute imports, production build optimization, mobile-first responsive layouts, touch-friendly interactions and large dataset performance testing**.

Day 16 adds **state persistence using localStorage, persistent filters, search input persistence, bookmark persistence, current-page persistence, 20,000-record performance testing and a complete web accessibility enhancement layer**.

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
- localStorage API
- Lighthouse Accessibility Audit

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
📱 Day 15 Task 2
Mobile Breakpoint Layouts
Day 15 Task 2 focuses on creating a mobile-first responsive catalogue with breakpoint-based layouts and touch-friendly interactions.

The layout starts from a mobile design and progressively expands for tablets, desktops and large desktop screens.
📐 Mobile-First Breakpoints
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
📊 Day 16 Task 1
State Persistence – Local Storage
Day 16 Task 1 focuses on maintaining application state between page refreshes using browser storage.

The application remembers important user interactions instead of resetting everything after a refresh.
✨ Day 16 Task 1 Features
- 20,000-record processing
- Search input persistence
- Status filter persistence
- Species filter persistence
- Sort selection persistence
- Bookmark persistence
- Current page persistence
- Automatic state restoration
- Safe localStorage access
- Storage error handling
- Bookmark add/remove functionality
- Persistent bookmark state
- Performance measurement
- Large dataset testing
💾 State Persistence
The application stores user preferences using localStorage.

Persisted state includes:
Search
The search input is saved and restored after refreshing the page.
Status Filter
The selected status filter is preserved.
Species Filter
The selected species filter is preserved.
Sort
The selected sorting option is preserved.
Bookmarks
Users can bookmark catalogue records.

Bookmarks remain available after refreshing the page.
Current Page
The current pagination page is saved and restored.
🔑 Storage Keys
The application uses versioned storage keys:
shopzone_filters_v1
shopzone_bookmarks_v1
shopzone_page_v1

This keeps persisted application state organized and reduces conflicts with unrelated browser storage.
⭐ Bookmark System
Each catalogue card includes an accessible bookmark control.

Users can:
- Add a bookmark
- Remove a bookmark
- See bookmarked records using the filled star
- Keep bookmarks after page refresh
- Receive toast feedback when bookmark state changes
Example:
☆  Not Bookmarked

★  Bookmarked

🔄 State Restoration Flow
User Opens Website
        ↓
Load Saved localStorage State
        ↓
Fetch API Records
        ↓
Normalize Records
        ↓
Create 20,000 Records
        ↓
Prepare Filters
        ↓
Restore Saved Filters
        ↓
Restore Bookmarks
        ↓
Restore Current Page
        ↓
Render Catalogue
        ↓
User Interacts
        ↓
Save Updated State

♿ Day 16 Task 2
Web Accessibility Audit
Day 16 Task 2 focuses on improving the accessibility of the ShopZone catalogue.

The application was enhanced with semantic HTML, ARIA attributes, keyboard navigation, visible focus indicators, accessible interactive controls, contrast improvements and Lighthouse accessibility auditing.
✨ Accessibility Features
Semantic HTML
The interface uses semantic elements such as:
- <header>
- <nav>
- <main>
- <section>
- <article>
- <footer>
This provides a meaningful document structure for screen readers and assistive technologies.
⌨️ Keyboard Navigation
All important interactive controls can be reached using the keyboard.

Keyboard-accessible elements include:
- Navigation links
- Search input
- Filter controls
- Sort control
- Bookmark buttons
- Pagination buttons
- Toast close buttons
- Other interactive controls
The application provides visible focus indicators using:
:focus-visible

⏭️ Skip Navigation
A skip link was added to allow keyboard users to quickly move to the main content.
<a class="skip-link" href="#main-content">
    Skip to main content
</a>

This reduces unnecessary keyboard navigation through repeated header content.
🏷️ ARIA Labels
ARIA attributes are used where additional context is required.

Examples include:
- aria-label
- aria-labelledby
- aria-live
- aria-atomic
- aria-current
- aria-pressed
- aria-hidden
These attributes improve communication between the application and assistive technologies.
⭐ Accessible Bookmark Controls
Bookmark buttons provide meaningful accessible names.

The button dynamically communicates whether the record can be bookmarked or unbookmarked.

Examples:
Add bookmark for Rick Sanchez

Remove bookmark for Rick Sanchez

Bookmark state is also communicated using:
aria-pressed="true"

or:
aria-pressed="false"

📄 Accessible Pagination
Pagination buttons include descriptive labels such as:
Go to previous page
Go to page 2
Go to next page

The current page is identified using:
aria-current="page"

This allows keyboard and screen-reader users to understand the current pagination state.
🔔 Live Status Messages
Dynamic application updates use live regions.

Examples include:
- Loading messages
- API status
- Filter results
- Toast notifications
- Empty catalogue messages
The application uses:
aria-live="polite"

so important updates can be communicated without unnecessarily interrupting the user.
🖼️ Accessible Images
Catalogue images include meaningful alternative text.

Example:
<img
    alt="Rick Sanchez character image"
>

Decorative interface icons can be hidden from assistive technologies using:
aria-hidden="true"

🎨 Focus Visibility
Interactive elements provide clear visual focus indicators.

The project uses:
:focus-visible {
    outline: 3px solid #4338ca;
    outline-offset: 4px;
}

This makes keyboard focus easier to identify.
🎨 Contrast Improvements
Text and interactive elements were reviewed and adjusted to improve readability.

Accessibility improvements include:
- Stronger text contrast
- Clear focus indicators
- Visible button states
- Readable secondary text
- Clear form control borders
- Improved bookmark button contrast
- Accessible pagination states
📱 Touch Accessibility
Interactive controls maintain touch-friendly sizes.

The project uses a minimum interactive target around:
44px

This makes buttons easier to operate on mobile devices.
♿ Reduced Motion
The project respects the user's reduced-motion preference.
@media (prefers-reduced-motion: reduce)

Animations and transitions are reduced or disabled when requested by the operating system.
🔍 Lighthouse Accessibility Audit
The application was tested using the Chrome Lighthouse Accessibility audit.

Audit configuration:
- Mode: Navigation
- Device: Mobile
- Category: Accessibility
The Lighthouse audit was used to check:
- Accessibility structure
- ARIA usage
- Keyboard accessibility
- Form labels
- Interactive element accessibility
- Image accessibility
- Focus visibility
- Contrast-related issues
- Navigation accessibility
Lighthouse Result
The final Lighthouse accessibility result was reviewed after implementing the Day 16 Task 2 accessibility improvements.
📊 20,000 Record Performance
The Day 16 application is configured to process:
20,000 records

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
- Persistent state
The public Rick and Morty API provides fewer unique character records than 20,000.

Therefore, API records are used as the source dataset and expanded into a 20,000-record stress-testing dataset.

This allows the application to test large client-side datasets without falsely claiming that the public API contains 20,000 unique characters.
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
- Bookmark interaction
Toast Notifications
Toast messages provide:
- Success feedback
- Error feedback
- Warning feedback
- Bookmark feedback
- Pagination feedback
- API loading feedback
- Filter feedback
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
- Safe localStorage parsing
- Validation of persisted bookmark IDs
- Graceful storage error handling
Browser storage contains only application preferences and bookmark IDs.
🧪 Testing
Vitest is used for automated testing.

Tests cover:
- API character normalization
- 20,000-record dataset generation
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
Install dependencies
npm install

Start development server
npm run dev

Run tests
npm test

Create production build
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

🔄 Complete Application Flow
User Opens Website
        ↓
Vite Development / Production Environment
        ↓
Load Saved State
        ↓
Loading Overlay
        ↓
Fetch Rick and Morty API
        ↓
Normalize API Records
        ↓
Create 20,000 Records
        ↓
Prepare Filters
        ↓
Restore Saved Preferences
        ↓
Restore Bookmarks
        ↓
Restore Current Page
        ↓
Render Catalogue
        ↓
Search / Filter / Sort
        ↓
Save Filter State
        ↓
Bookmark Records
        ↓
Save Bookmark State
        ↓
Pagination
        ↓
Save Current Page
        ↓
Responsive Layout
        ↓
Keyboard / Touch / Desktop Interaction
        ↓
Accessibility Feedback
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
- 20,000-record performance testing
- Mobile-first responsive design
- Tablet and desktop breakpoints
- Touch-friendly interactions
- Reusable API functions
- Automated tests
- Persistent user state
- Persistent bookmarks
- Persistent filters
- Keyboard accessibility
- ARIA support
- Lighthouse accessibility auditing
- Easy maintenance
Trade-offs
- The public API contains fewer unique characters than 20,000.
- API-derived records are reused to create the 20,000-record stress dataset.
- Client-side filtering keeps records in browser memory.
- Large datasets require additional browser memory.
- CSS animations add a small amount of rendering work.
- Touch devices cannot use hover interactions, so touch feedback is provided instead.
- Browser storage availability can vary by browser or privacy settings.
- Persisted data is limited to lightweight application state rather than complete catalogue records.
- Accessibility attributes add additional markup and implementation complexity.
📝 Design Notes
The project keeps configuration separate from application logic.

The interface uses subtle animations to provide feedback without distracting users.
Day 15 Implementation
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
Day 16 Task 1 Implementation
The Day 16 Task 1 implementation extends the project with:
- Persistent application state
- Search persistence
- Filter persistence
- Sort persistence
- Bookmark persistence
- Pagination persistence
- Safe browser storage handling
- Large dataset performance testing
Day 16 Task 2 Implementation
The Day 16 Task 2 implementation extends the project with:
- Semantic HTML
- ARIA labels
- ARIA live regions
- Keyboard navigation
- Skip navigation
- Visible focus indicators
- Accessible bookmark controls
- Accessible pagination
- Accessible form controls
- Improved text contrast
- Touch-friendly controls
- Reduced-motion support
- Lighthouse accessibility auditing
📌 Day 16 Final Summary
Day 16 upgraded the ShopZone e-commerce product catalogue with:
- State persistence
- localStorage integration
- Search input persistence
- Status filter persistence
- Species filter persistence
- Sort persistence
- Bookmark functionality
- Persistent bookmarks
- Current page persistence
- Automatic state restoration
- Safe storage parsing
- Storage error handling
- 20,000-record performance testing
- Search and filtering
- Sorting and pagination
- Loading and skeleton effects
- Toast notifications
- Input validation
- Error handling
- Security checks
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Skip navigation
- Accessible bookmarks
- Accessible pagination
- Focus-visible indicators
- Contrast improvements
- Reduced-motion support
- Lighthouse accessibility audit
- Automated testing
📌 Final Project Status
Day 15
- ✅ Vite configuration implemented
- ✅ Absolute imports implemented
- ✅ Environment configuration implemented
- ✅ Production optimization implemented
- ✅ Mobile-first layout implemented
- ✅ Responsive breakpoints implemented
- ✅ Touch interaction support implemented
- ✅ 15,000-record testing completed
- ✅ Day 15 Task 1 completed
- ✅ Day 15 Task 2 completed
Day 16
Task 1 – State Persistence
- ✅ 20,000 records handled successfully
- ✅ State persistence implemented
- ✅ Search persistence implemented
- ✅ Filter persistence implemented
- ✅ Sort persistence implemented
- ✅ Bookmark persistence implemented
- ✅ Current page persistence implemented
- ✅ Storage error handling implemented
- ✅ 7 / 7 tests passed
- ✅ Production build successful
Task 2 – Web Accessibility Audit
- ✅ Semantic HTML implemented
- ✅ ARIA labels implemented
- ✅ Keyboard navigation implemented
- ✅ Skip navigation implemented
- ✅ Focus-visible states implemented
- ✅ Accessible bookmark controls implemented
- ✅ Accessible pagination implemented
- ✅ Live regions implemented
- ✅ Contrast improvements implemented
- ✅ Touch accessibility maintained
- ✅ Reduced-motion support maintained
- ✅ Lighthouse accessibility audit completed
- ✅ README documentation updated
🎯 Project Result
ShopZone is now a responsive, performance-focused, state-persistent and accessibility-focused e-commerce catalogue capable of processing 20,000 records while maintaining user preferences, bookmarks, filters and pagination state across page refreshes.

The application also provides keyboard-friendly navigation, ARIA support, accessible interactive controls, visible focus states, responsive touch interactions and Lighthouse-based accessibility verification.
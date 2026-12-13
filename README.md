# 🛍️ ShopZone – Day 14 Task 1

## Asynchronous Fetch Operations – E-commerce Product Catalogue

ShopZone is a responsive and interactive e-commerce product catalogue built using **HTML5, CSS3, Vanilla JavaScript, Vite and the Rick and Morty REST API**.

The application asynchronously fetches character data from a public API and processes the data into a large catalogue containing **10,000 records** for performance testing.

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

## ✨ Day 14 Features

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
- Loading state
- Error handling
- Empty state
- Input validation
- Safe DOM rendering
- Responsive design
- Lazy-loaded images
- Accessibility support

---

## 📊 Performance

The application displays:

- **API Records** – Number of records received from the API
- **Processed Records** – 10,000 records used for performance testing
- **Fetch Time** – Time taken to fetch API data
- **Render Time** – Time taken to render catalogue data

The application is designed to handle **10,000 processed records** efficiently.

---

## 🔐 Security Considerations

- No API key or secret is required.
- User search input is length-limited.
- Dynamic content uses safe DOM methods such as `textContent`.
- Image URLs are accepted only when using HTTPS.
- `.env.local` and environment-specific local files are ignored by Git.
- No sensitive credentials are stored in the project.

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
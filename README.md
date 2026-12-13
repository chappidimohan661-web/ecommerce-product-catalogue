# 🛍️ ShopZone — E-commerce Product Catalogue

A responsive and interactive **E-commerce Product Catalogue** built using HTML5, CSS3, JavaScript, Vite, and Vitest.

## 📌 Day 13 — Task 1

This project focuses on building a clean and responsive e-commerce product catalogue using **Flexbox, CSS Grid, semantic HTML, and JavaScript**.

The application is designed to handle **5,000 product records** efficiently.

---

## ✨ Features

- Responsive e-commerce landing page
- Semantic HTML5 structure
- Product catalogue with 5,000 records
- Product search
- Category filtering
- Product sorting
- Pagination
- Product images
- Product ratings
- Price display
- Shopping cart counter
- Loading/performance timing
- Empty search result handling
- Responsive design for desktop, tablet, and mobile
- Error handling
- Input validation

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Vite
- Vitest

---

## 📁 Project Structure

```text
ecommerce-product-catalogue/
│
├── index.html
├── style.css
├── script.js
├── config.js
├── products.js
├── package.json
├── README.md
│
└── tests/
    └── catalogue.test.js
```

---

## 📊 Performance

The application was tested with exactly **5,000 product records**.

### Result

```text
Loaded 5,000 products in 2.50 ms
```

Only the products required for the current page are rendered in the DOM, which helps reduce unnecessary rendering work.

---

## 🧪 Testing

Vitest is used for automated testing.

The tests verify:

- Exactly 5,000 products are generated
- Required product fields exist
- Product prices are positive
- Product ratings are within the valid range
- Product image URLs are valid

Run tests using:

```bash
npm test
```

---

## 🎨 Design Notes

The interface uses:

- **CSS Grid** for the product catalogue
- **Flexbox** for navigation and controls
- Responsive breakpoints for different screen sizes
- Consistent spacing and typography
- Product cards with clear visual hierarchy
- Semantic HTML elements for better structure

---

## 🔐 Security Considerations

The application avoids inserting user input directly as HTML.

Search input is processed and displayed safely using JavaScript DOM APIs.

The application also limits search input length to prevent unnecessarily large input values.

No sensitive user information is stored.

---

## ⚠️ Error Handling

The application handles:

- Invalid search input
- Empty search results
- Missing product data
- Image loading failures
- Product generation errors

User-friendly status messages are displayed when required.

---

## 🧩 Edge Cases Tested

The application considers:

- Empty search queries
- Search queries with no matching products
- Large product datasets
- Invalid product values
- Missing product images
- Boundary pagination cases
- Very long search input

---

## ⚖️ Trade-offs

### Advantages

- Simple architecture
- Fast client-side filtering
- Easy to maintain
- No backend required
- Handles 5,000 records efficiently
- Responsive across devices

### Trade-offs

- Product data is generated on the client side
- Product images use external image URLs
- A real production application would normally use a backend/database
- Very large datasets beyond the current requirement may require server-side pagination

---

## ⚙️ Configuration

Application settings are maintained separately in:

```text
config.js
```

Important settings include:

```javascript
PRODUCTS_PER_PAGE
TOTAL_PRODUCTS
MAX_SEARCH_LENGTH
DEFAULT_SORT
```

This keeps configuration values outside the main application logic.

---

## 🚀 Run the Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🎯 Conclusion

ShopZone demonstrates how a responsive e-commerce catalogue can be designed using semantic HTML, CSS Grid, Flexbox, and JavaScript while efficiently handling **5,000 product records**.

The project also includes automated tests, input validation, error handling, performance measurement, security considerations, and responsive design practices.
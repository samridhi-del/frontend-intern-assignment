
# Samridhi's Dashboard

A modern, responsive e-commerce dashboard built with **React** and **Tailwind CSS**, featuring:

- Product listing from [Fake Store API](https://fakestoreapi.com/)
- Filters by category, price, and sale items
- Sorting by price
- Favorites management with local storage
- Pagination
- Product modal with details
- Slideshow hero banner with "Shop Now" functionality
- Skeleton loaders while fetching data
- Dark and light theme toggle
- Coupon banner with copy-to-clipboard functionality
- Responsive layout

---

## Demo

You can preview the app locally after following the installation steps below.

---

## Features

1. **Product Cards**
   - Display image, title, category, price, rating, and sale badge
   - Favorite toggle
   - Clicking a card opens a detailed product modal

2. **Filters & Sorting**
   - Search by product title
   - Filter by category
   - Price ranges: under $50, $50-$200, over $200
   - Show only sale items
   - Sort by price ascending or descending

3. **Favorites**
   - Add/remove favorite products
   - View all favorite products separately
   - Data persisted in `localStorage`

4. **Slideshow**
   - Hero carousel displaying top 5 products
   - "Shop Now" button scrolls to filtered category products

5. **Skeleton Loading**
   - Displays loading skeleton cards while data is fetched
   - Matches actual product card dimensions

6. **Theme Toggle**
   - Dark and light theme support
   - Saved preference in localStorage

7. **Coupon Banner**
   - Flash sale banner with copyable coupon code
   - Animated pulse effect

---

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/samridhi-dashboard.git
cd samridhi-dashboard
````

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Run the development server**

```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:5173](http://localhost:5173) to view the app in your browser.

---

## Project Structure

```
src/
├─ components/
│  ├─ Header.jsx
│  ├─ FilterBar.jsx
│  ├─ ProductCard.jsx
│  ├─ SkeletonCard.jsx
│  ├─ ProductModal.jsx
│  ├─ Pagination.jsx
│  ├─ Slideshow.jsx
│  └─ CouponBanner.jsx
├─ hooks/
│  ├─ useLocalStorage.js
│  └─ useTheme.js
├─ icons/
│  ├─ HeartIcon.jsx
│  ├─ BagIcon.jsx
│  ├─ StarIcon.jsx
│  └─ other icons...
├─ App.jsx
├─ index.jsx
└─ index.css
```

---

## Tailwind Configuration

The project uses **Tailwind CSS with custom colors and animations**. Example configuration:

```js
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#ff8906',
        secondary: '#e53170',
        tertiary: '#f25f4c',
        background: '#0f0e17',
        headline: '#fffffe',
        paragraph: '#a7a9be',
        'button-text': '#fffffe',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in-up': 'slideInUp 0.3s ease-out',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideInUp: { '0%': { transform: 'translateY(20px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
      },
    },
  },
}
```

---

## Dependencies

* **React** 19+
* **Tailwind CSS**
* **Vite** for fast development and bundling

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

---

## License

MIT License

---

## Author

Samridhi Dashboard Project


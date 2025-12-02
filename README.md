# Norfolk Restaurant Initiative

**Savor the Spirit of Norfolk**

The Norfolk Restaurant Initiative (NRI) is a non-profit organization dedicated to fostering digital equity and economic resilience for independent restaurateurs in Norfolk, Virginia.

---

## Our Mission

We exist to solve the "Digital Equity Gap" - the reality that independent restaurants lose business to national chains due to poor web presence. Our mission is to provide the technological infrastructure, marketing advocacy, and community support necessary for local businesses to thrive in a digital-first economy.

---

## Core Values

### Digital Equity
We provide enterprise-grade technology at little to no cost, ensuring that budget constraints never prevent a restaurant from having a professional online presence.

### Cultural Preservation
We protect Norfolk's unique culinary identity by championing the diverse flavors and traditions that make our city's food scene special.

### Sustainability
We use accessible, modern technologies maintained by community volunteers, ensuring long-term viability without ongoing costs to restaurants.

### Transparency
We are 100% service-focused with no hidden fees and no data selling. Every decision we make prioritizes the success of the restaurants we serve.

---

## Features

### Restaurant Directory
A central hub for discovering local Norfolk restaurants with:
- Real-time search functionality
- Multi-filter system (cuisine type, district, price range)
- Responsive grid layout optimized for all devices
- Verified restaurant badges

### Impact Dashboard
Interactive visualization of community impact including:
- Number of restaurants supported
- Digital value delivered to the community
- Districts served across Norfolk

### Resources for Restaurant Owners
- Downloadable marketing assets (window decals, social media graphics)
- Digital literacy educational content
- Application intake for new restaurant partners

### Donation Portal
Transparent funding breakdown showing exactly how contributions support local restaurants.

### Coalition Network
Information about partners and stakeholders working together to strengthen Norfolk's food ecosystem.

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend Framework | React 18.3.1 |
| Build Tool | Vite 5.4.10 |
| Styling | Tailwind CSS 3.4.15 |
| Routing | React Router DOM 6.28.0 |
| Animations | Framer Motion 12.23.24 |
| Icons | Lucide React 0.460.0 |
| Analytics | React GA4 2.1.0 |
| Code Quality | ESLint 9.13.0 |

### Design System

**Color Palette:**
- Primary (Navy): #0f172a - Represents harbor, trust, and authority
- Secondary (Gold): #f59e0b - Represents warmth, food, and hospitality

**Typography:**
- Headings: Playfair Display (serif)
- Body Text: Inter (sans-serif)

---

## Project Structure

```
nri/
├── src/
│   ├── pages/                    # Page components
│   │   ├── Home.jsx
│   │   ├── Directory.jsx
│   │   ├── About.jsx
│   │   ├── Resources.jsx
│   │   ├── Impact.jsx
│   │   ├── Donate.jsx
│   │   ├── Apply.jsx
│   │   ├── Coalition.jsx
│   │   └── NotFound.jsx
│   ├── components/
│   │   ├── layout/              # Navbar, Footer, Layout
│   │   ├── directory/           # RestaurantCard, FilterBar, Skeleton
│   │   ├── common/              # ErrorBoundary, CountUp, ScrollReveal
│   │   └── ui/                  # Button, Card
│   ├── data/                    # Mock data and statistics
│   ├── hooks/                   # Custom React hooks
│   ├── utils/                   # Utility functions
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # React entry point
│   └── index.css                # Tailwind directives and custom styles
├── public/                      # Static assets
├── docs/                        # Project documentation
├── mockups/                     # Design mockups
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── index.html
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/nmang004/norfolkeats.git
   cd nri
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 Measurement ID |
| `VITE_ENABLE_ANALYTICS` | Force enable analytics (optional) |

---

## Accessibility

This project is committed to WCAG 2.1 Level AA compliance:

- Semantic HTML structure
- Keyboard navigation support
- Alt text on all images
- Minimum 44x44px touch targets
- Color contrast compliance
- Screen reader compatibility

---

## Performance

Target: 90+ Google Lighthouse score across all categories

- Lazy loading for images
- WebP image format support
- Optimized bundle size with Vite
- Client-side rendering for cost-effective hosting

---

## Districts Served

- Downtown
- Ghent
- Ocean View
- Park Place
- Wards Corner
- Military Circle

---

## Cuisine Types Featured

- Soul Food
- Seafood
- Caribbean
- Mexican
- Vietnamese
- Italian
- American
- BBQ

---

## Contributing

We welcome contributions from community volunteers. This project intentionally uses JavaScript (not TypeScript) to maximize accessibility for volunteer developers of all skill levels.

### Code Style

- Follow existing patterns in the codebase
- Use ESLint for code quality checks
- Write accessible, semantic HTML
- Keep components focused and reusable

### Getting Involved

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## Impact Statistics

- 50+ restaurants supported
- $0 fees charged (always free)
- 100% local and community-driven
- $75,000+ in estimated digital value delivered

---

## Contact

- Website: norfolkeats.org
- Location: Norfolk, Virginia

---

## License

This project is developed and maintained by the Norfolk Restaurant Initiative, a non-profit organization dedicated to supporting local restaurants in Norfolk, Virginia.

---

**Together, we preserve the flavors that make Norfolk unique.**

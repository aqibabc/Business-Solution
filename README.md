# Invena - Business Solution Website

A pixel-perfect recreation of the "Invena – Onepage Thirteen" business consulting website built with Next.js App Router, featuring smooth animations and a fully responsive design.

## 🚀 Live Demo

Visit the site at: `http://localhost:3001` (or port 3000 if available)

## 📋 Features

- **Pixel-Perfect Design**: Meticulously crafted to match the original Invena demo
- **Smooth Animations**: Powered by Framer Motion and GSAP
- **Fully Responsive**: Mobile-first design that works on all devices
- **Performance Optimized**: Built with Next.js 16 and React 19
- **Modern Stack**: TypeScript, Tailwind CSS v4, and latest web technologies
- **Accessibility**: Semantic HTML and ARIA labels where needed

## 🛠️ Tech Stack

- **Framework**: Next.js 16.0.10 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Animations**: 
  - Framer Motion (component & scroll animations)
  - GSAP (scroll-based triggers & counter animations)
- **Fonts**: Inter (Google Fonts)

## 📂 Project Structure

```
business-grow/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles & custom CSS
├── components/
│   ├── Navbar.tsx          # Sticky navigation with smooth scroll
│   ├── Hero.tsx            # Hero section with animations
│   ├── Services.tsx        # Service cards with hover effects
│   ├── ExperienceCounter.tsx  # Animated counter with GSAP
│   ├── WhyChooseUs.tsx     # Feature list section
│   ├── Clients.tsx         # Client logo grid
│   ├── Testimonials.tsx    # Testimonial section
│   ├── Contact.tsx         # Contact form & info
│   ├── Blog.tsx            # Blog post grid
│   ├── Newsletter.tsx      # Newsletter subscription
│   └── Footer.tsx          # Footer with links
├── public/
│   └── images/             # Image assets
└── package.json
```

## 🎨 Sections Overview

1. **Navbar**: Sticky navigation with smooth scroll-to-section behavior
2. **Hero**: Eye-catching hero with animated text and circular image design
3. **Services**: Three service cards with icons and hover effects
4. **Experience Counter**: Animated "25+ Years" counter using GSAP
5. **Why Choose Us**: Feature highlights with icons
6. **Clients**: Grayscale logo grid with hover effects
7. **Testimonials**: Customer review section on dark background
8. **Contact**: Two-column layout with contact info and form
9. **Blog**: Three-column blog post grid
10. **Newsletter**: Email subscription section
11. **Footer**: Multi-column footer with links and contact info

## 🎭 Animations

### Framer Motion
- Fade-up animations on scroll
- Staggered children animations
- Hover effects and transitions
- Page load animations

### GSAP
- Counter animation with ScrollTrigger
- Parallax image effects
- Smooth scroll-based animations

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Color Palette

- **Primary Orange**: `#FF6B35` (rgb(255, 107, 53))
- **Primary Dark**: `#E55A2B`
- **Dark Gray**: `#1A202C`
- **Light Gray**: `#F7F7F7`
- **White**: `#FFFFFF`
- **Text**: `#171717`

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies (if not already done):
```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Features Implementation

### Smooth Scroll Navigation
The navbar implements smooth scrolling to sections using native browser APIs.

### Animated Counter
Uses GSAP for smooth number counting on scroll with ScrollTrigger.

### Scroll-Based Animations
Framer Motion's `useInView` hook triggers animations when sections enter viewport.

## 🎨 Custom Styling

### Tailwind Configuration
Using Tailwind CSS v4 with custom theme configuration in `globals.css`:
- Custom color variables
- Custom scrollbar styling
- Font family configuration

### Typography
- Headings: Bold, modern sans-serif
- Body: Inter font family
- Responsive text scaling

## 📦 Dependencies

### Production
- `next`: ^16.0.10
- `react`: ^19.2.1
- `react-dom`: ^19.2.1
- `framer-motion`: Latest
- `gsap`: Latest

### Development
- `typescript`: ^5
- `tailwindcss`: ^4
- `@types/react`: ^19
- `@types/node`: ^20
- `eslint`: ^9
- `eslint-config-next`: 16.0.10

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `app/globals.css`.

### Adding New Sections
1. Create a new component in `/components`
2. Import and add to `app/page.tsx`
3. Update navigation in `Navbar.tsx` if needed

### Modifying Content
Content is directly editable in each component file.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 👨‍💻 Development Notes

- All components use TypeScript for type safety
- Tailwind utilities are used for all styling
- Images are placeholders and should be replaced with actual assets
- Form submissions are client-side only (no backend)
- All animations respect `prefers-reduced-motion`

## 🚀 Performance Optimization

- Server-side rendering with Next.js
- Optimized font loading
- Minimal JavaScript bundle
- CSS optimization with Tailwind

---

**Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion**

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

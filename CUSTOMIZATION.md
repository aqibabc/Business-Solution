# Component Usage Guide

## How to Customize Each Component

### 1. Navbar (`components/Navbar.tsx`)

#### Change Menu Items
```typescript
const menuItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Service', id: 'service' },
  { name: 'Contact', id: 'contact' },
  // Add more items here
];
```

#### Change Logo Text
```typescript
<h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
  Your Company <span className="text-orange-500">Your Tagline</span>
</h1>
```

#### Change CTA Button
```typescript
<button className="bg-orange-500 hover:bg-orange-600...">
  Your CTA Text
</button>
```

---

### 2. Hero (`components/Hero.tsx`)

#### Update Heading
```typescript
<motion.h1 className="text-4xl...">
  Your Name or Company
</motion.h1>
```

#### Change Tag/Badge
```typescript
<span className="inline-block bg-orange-100...">
  Your Service Category
</span>
```

#### Update Description
```typescript
<motion.p className="text-lg...">
  Your compelling description text here
</motion.p>
```

#### Change Button Labels
```typescript
<button>Get Your Free Quote</button>
<button>Your Secondary CTA</button>
```

---

### 3. Services (`components/Services.tsx`)

#### Add/Edit Services
```typescript
const services = [
  {
    id: 1,
    title: 'Your Service Name',
    description: 'Your service description',
    icon: '🎯', // Emoji or use <svg>
  },
  // Add more services
];
```

#### Change Section Heading
```typescript
<h2 className="text-3xl...">
  Your Services Heading
</h2>
```

---

### 4. ExperienceCounter (`components/ExperienceCounter.tsx`)

#### Change Counter Value
```typescript
gsap.to(counter, {
  value: 30, // Change to your desired number
  duration: 2.5,
  // ...
});
```

#### Update Text
```typescript
<p className="text-2xl...">
  Years of Excellence // Your custom text
</p>
```

---

### 5. WhyChooseUs (`components/WhyChooseUs.tsx`)

#### Update Features
```typescript
const features = [
  {
    id: 1,
    title: 'Your Feature Title',
    description: 'Your feature description',
    icon: '⏰', // Emoji or SVG
  },
  // Add more features
];
```

#### Change Section Heading
```typescript
<h2 className="text-3xl...">
  Your Unique Value Proposition
</h2>
```

---

### 6. Clients (`components/Clients.tsx`)

#### Add Client Logos
Replace placeholder divs with actual images:
```typescript
<img 
  src="/images/clients/logo-1.png" 
  alt="Client Name"
  className="w-full h-20 object-contain"
/>
```

#### Adjust Number of Clients
```typescript
const clients = [
  { id: 1, name: 'Client 1', logo: '/images/client-1.png' },
  { id: 2, name: 'Client 2', logo: '/images/client-2.png' },
  // Add as many as needed
];
```

---

### 7. Testimonials (`components/Testimonials.tsx`)

#### Change Testimonial Content
```typescript
<p className="text-xl...">
  Your testimonial text here. Customer feedback and reviews.
</p>
```

#### Update Author Details
```typescript
<h5>Customer Name</h5>
<p>Position at Company Name</p>
```

#### Add Multiple Testimonials (Carousel)
Create an array and map through it:
```typescript
const testimonials = [
  {
    id: 1,
    text: 'Testimonial 1',
    author: 'John Doe',
    role: 'CEO at Company',
  },
  // Add more
];
```

---

### 8. Contact (`components/Contact.tsx`)

#### Update Contact Information
```typescript
<p className="text-xl font-bold">(+1) 234-567-8900</p>
<p className="text-xl font-bold">your@email.com</p>
<p className="text-xl font-bold">Your Address Here</p>
```

#### Add Form Backend
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Add your API call here
  const response = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  
  // Handle response
};
```

#### Add More Form Fields
```typescript
<input
  type="text"
  name="company"
  placeholder="Company Name"
  // ...
/>
```

---

### 9. Blog (`components/Blog.tsx`)

#### Add Blog Posts
```typescript
const blogPosts = [
  {
    id: 1,
    category: 'Technology',
    author: 'Jane Smith',
    title: 'Your Blog Post Title',
    image: '/images/blog/post-1.jpg',
    slug: 'your-blog-post-slug',
  },
  // Add more posts
];
```

#### Link to Blog Post Pages
```typescript
import Link from 'next/link';

<Link href={`/blog/${post.slug}`}>
  Read More
</Link>
```

---

### 10. Newsletter (`components/Newsletter.tsx`)

#### Change Heading
```typescript
<h3 className="text-3xl...">
  Your Newsletter Heading
</h3>
```

#### Add Backend Integration
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    
    alert('Successfully subscribed!');
    setEmail('');
  } catch (error) {
    alert('Subscription failed. Please try again.');
  }
};
```

---

### 11. Footer (`components/Footer.tsx`)

#### Update Quick Links
```typescript
const quickLinks = [
  'Your Link 1',
  'Your Link 2',
  'Your Link 3',
  // ...
];
```

#### Change Company Info
```typescript
<h2 className="text-2xl...">
  Your Company <span>Your Tagline</span>
</h2>
<p className="text-gray-400...">
  Your company description here
</p>
```

#### Update Contact Details
```typescript
<p className="text-white font-semibold">(+1) 234-567-8900</p>
<p className="text-white font-semibold">your@email.com</p>
```

---

## Global Customization

### Colors (app/globals.css)
```css
:root {
  --color-primary: #YOUR_PRIMARY_COLOR;
  --color-primary-dark: #YOUR_DARK_COLOR;
}
```

### Typography (app/layout.tsx)
```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({
  subsets: ["latin"],
  variable: "--font-your-font",
});
```

### Animation Speeds
Adjust in each component:
```typescript
transition={{ duration: 0.8 }} // Change duration
```

### Breakpoints
Tailwind breakpoints used:
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px

---

## Adding New Sections

### 1. Create Component
```bash
# Create new file
touch components/YourSection.tsx
```

### 2. Component Template
```typescript
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function YourSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          {/* Your content here */}
        </motion.div>
      </div>
    </section>
  );
}
```

### 3. Import in page.tsx
```typescript
import YourSection from '@/components/YourSection';

// Add to JSX
<YourSection />
```

### 4. Add to Navigation (if needed)
Update `Navbar.tsx` menuItems array.

---

## Tips & Best Practices

### 1. Image Optimization
```typescript
import Image from 'next/image';

<Image
  src="/images/your-image.jpg"
  alt="Description"
  width={500}
  height={300}
  priority // For above-fold images
/>
```

### 2. SEO Optimization
Update `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: 'Your Page Title',
  description: 'Your meta description',
  keywords: 'your, keywords, here',
};
```

### 3. Performance
- Use `loading="lazy"` for images
- Minimize animation complexity
- Use CSS transforms for animations
- Debounce scroll events if adding custom handlers

### 4. Accessibility
```typescript
// Add ARIA labels
<button aria-label="Close menu">X</button>

// Add alt text to images
<img src="..." alt="Descriptive text" />

// Ensure keyboard navigation
<button onKeyDown={handleKeyPress}>...</button>
```

---

## Common Customization Scenarios

### Change Primary Color
1. Update `app/globals.css` variables
2. Update `tailwind.config` if using custom colors
3. Replace `orange-500` classes with your color

### Add Social Media Icons
```typescript
// In Footer.tsx
<div className="flex gap-4">
  <a href="https://facebook.com/yourpage">
    <svg><!-- Facebook icon --></svg>
  </a>
  <a href="https://twitter.com/yourpage">
    <svg><!-- Twitter icon --></svg>
  </a>
</div>
```

### Implement Dark Mode
```typescript
// In layout.tsx
<html className={theme === 'dark' ? 'dark' : ''}>

// In components
<div className="bg-white dark:bg-gray-900">
```

---

**For more help, refer to:**
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/docs/)

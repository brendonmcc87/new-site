# Lazorback Customs - Homepage PRD

## Original Problem Statement
Build a homepage for Lazorback Customs - a company specializing in:
- Custom embroidery
- Custom laser art
- Coming soon: custom CNC router work
- Top products: Hats (#1) and Hoodies (#2)
- Ready-made apparel and Lazorback brand merch
- Include image gallery

## User Choices & Inputs
- **Brand Colors**: Neon green (#39ff14) and black
- **Design Style**: Bold & edgy (industrial, modern)
- **Primary CTA**: Request custom quote
- **Key Features**: Services section, product showcase, ready-made apparel, brand merch, image gallery

## Architecture & Tech Stack
- **Frontend**: React 19, Tailwind CSS, shadcn/ui components
- **Styling**: Custom neon green/black theme with bold design
- **Components**: Modular component architecture
- **State Management**: React hooks (useState)
- **Data**: Mock data structure for products, services, gallery

## User Personas
1. **Custom Order Clients**: Businesses/individuals seeking custom embroidery or laser art
2. **Retail Shoppers**: Customers looking for ready-made apparel and branded merch
3. **Portfolio Viewers**: Potential clients exploring past work before ordering

## Core Requirements (Static)
1. Bold, edgy design with neon green (#39ff14) and black color scheme
2. Smooth navigation and scroll behavior
3. Mobile responsive design
4. Interactive quote request system
5. Image gallery with lightbox functionality
6. Multiple product categories (custom, ready-made, merch)
7. Service showcase with "coming soon" CNC feature

## What's Been Implemented (December 2025)
### ✅ Completed - Initial Frontend MVP
**Date**: December 2025

**Latest Update**: Integrated official Lazorback mascot logo throughout the website

**Components Created**:
1. **Header** (`/app/frontend/src/components/Header.jsx`)
   - Sticky navigation with official Lazorback mascot logo
   - Logo hover effects with neon glow
   - Smooth scroll navigation
   - Mobile hamburger menu
   - CTA button for quote requests

2. **Hero Section** (`/app/frontend/src/components/Hero.jsx`)
   - **Featured mascot logo** with animated pulse effect
   - Bold headline with neon text effect
   - Industrial workshop background image
   - Animated grid pattern overlay
   - Dual CTAs (Request Quote + View Work)
   - Stats showcase (500+ projects, 100% custom, 24/7 support)
   - Scroll indicator animation

3. **Services Section** (`/app/frontend/src/components/Services.jsx`)
   - Three service cards with hover effects
   - Custom Embroidery, Laser Art, CNC (coming soon)
   - Feature lists with checkmarks
   - Neon glow hover effects

4. **Featured Products** (`/app/frontend/src/components/FeaturedProducts.jsx`)
   - 4-column grid layout (hats & hoodies)
   - Product cards with image, rating, price
   - Hover zoom effects
   - Quick customize button overlay
   - Category badges

5. **Ready-Made Apparel** (`/app/frontend/src/components/ReadyMadeApparel.jsx`)
   - In-stock product showcase
   - Add to cart functionality (mock)
   - 4-item grid with hover effects

6. **Lazorback Brand Merch** (`/app/frontend/src/components/LazorbackMerch.jsx`)
   - **Dual mascot logos** flanking the section header
   - Official branded merchandise section
   - 3-column layout with premium styling
   - **Mascot logo overlay** on product hover
   - Buy now functionality (mock)
   - Brand statement section with featured mascot
   - Rotating logo hover effects

7. **Gallery** (`/app/frontend/src/components/Gallery.jsx`)
   - 6-image grid showcasing laser art and embroidery
   - Lightbox modal for image viewing
   - Category badges
   - Click-to-expand functionality

8. **Quote Modal** (`/app/frontend/src/components/QuoteModal.jsx`)
   - Full-featured quote request form
   - Fields: name, email, phone, service selection, project details
   - Form validation
   - Toast notification on submission (mock)
   - Responsive design

9. **Footer** (`/app/frontend/src/components/Footer.jsx`)
   - **Official Lazorback mascot logo** with hover animation
   - Brand info and contact details
   - Quick links navigation
   - Services list
   - CTA section for quote requests
   - Social media links
   - Copyright info

**Brand Assets**:
- **Official Mascot Logo** saved at `/app/frontend/public/lazorback-logo.png`
- Fierce razorback/boar design with lightning bolts
- "LESS TACK MORE LASER" tagline
- Integrated throughout: header, hero, merch section, footer
- Neon green glow effects on hover
- Animated pulse and rotation effects

**Styling & Design**:
- Custom CSS with neon text effects
- Smooth scroll behavior
- Custom scrollbar (neon green)
- Navigation link hover effects
- Fade-in animations
- Bold typography
- High-contrast color scheme

**Mock Data** (`/app/frontend/src/mock/data.js`):
- Services array (3 services)
- Featured products (4 items)
- Ready-made apparel (4 items)
- Lazorback merch (3 items)
- Gallery images (6 items)
- Testimonials (3 reviews)

**Interactive Features**:
- Smooth scroll navigation
- Quote modal system
- Image gallery with lightbox
- Mobile responsive menu
- Product hover effects
- Add to cart (mock)
- Buy now (mock)
- Form submissions (mock)

## Prioritized Backlog

### P0 - Next Phase (Backend Development)
1. Backend API for quote submissions
2. Database schema for quotes, products, gallery
3. Email notification system for quote requests
4. Admin panel for managing products and gallery
5. Contact form processing
6. Newsletter signup

### P1 - Enhancement Features
1. Shopping cart functionality with checkout
2. User authentication for order tracking
3. Product customization tool (design preview)
4. Customer testimonials management
5. Blog/news section
6. SEO optimization
7. Analytics integration

### P2 - Advanced Features
1. Real-time chat support
2. Design upload and preview system
3. Pricing calculator
4. Order tracking portal
5. Customer gallery (user-submitted photos)
6. Social media feed integration
7. Video showcases

## Next Action Items
1. **Proceed with backend development** - Create API endpoints for quote submissions, product management
2. **Database setup** - Design MongoDB schemas for quotes, products, gallery items
3. **Email integration** - Set up email service for quote notifications
4. **Shopping cart** - Implement full e-commerce functionality for ready-made items
5. **Admin dashboard** - Build interface for managing content and orders

## Notes
- All product interactions currently use mock data
- Quote form submissions log to console and show toast
- Shopping cart and purchase flows are placeholders
- Images sourced from Unsplash via vision_expert_agent
- Design follows bold & edgy aesthetic with neon green/black theme
- Mobile responsive with smooth animations and transitions

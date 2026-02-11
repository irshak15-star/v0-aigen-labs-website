# Aigen Labs Website - Project Files

Complete file structure and description of all project files.

## HTML Pages (5 files)

### 1. `index.html` - Home Page
**Size:** ~265 lines | **Lines of Code:** Main landing page
**Sections:**
- Navigation header with responsive menu
- Hero section with main CTA
- Services grid with 4 service cards
- Why Choose Aigen Labs section
- About company section with stats
- Testimonials carousel
- Footer with links and contact

**Key Features:**
- Interactive service detail toggles
- Responsive grid layouts
- WhatsApp floating button
- Mobile menu hamburger

### 2. `services.html` - Services Detail Page
**Size:** ~282 lines
**Sections:**
- Page header banner
- 4 detailed service cards:
  * Digital Marketing (with ROI stats)
  * Brand Identity Design (with case stats)
  * Web Development (with performance stats)
  * Business Automation (with efficiency stats)
- CTA section
- Footer

**Key Features:**
- Service lists with checkmarks
- Statistical proof boxes
- Detailed descriptions
- Clear CTAs for each service

### 3. `about.html` - About Page
**Size:** ~257 lines
**Sections:**
- Page header
- Company story with image
- Mission, Vision, Values cards
- Why Choose Us with 6 reasons
- Team member showcase (4 team members)
- Company statistics
- CTA section
- Footer

**Key Features:**
- Team member cards with images
- Large statistics display
- Mission/Vision/Values cards
- Numbered reason cards

### 4. `cases.html` - Cases/Portfolio Page
**Size:** ~243 lines
**Sections:**
- Page header
- Filter buttons (All, Marketing, Branding, Development, Automation)
- 6 case study cards with:
  * Image with hover overlay
  * Category badge
  * Title and description
  * "View Case" button
- Case detail modal popup
- CTA section
- Footer

**Key Features:**
- Case filtering by category
- Modal popups with detailed case information
- Hover animations on images
- Dynamic case data in JavaScript

### 5. `contact.html` - Contact Page
**Size:** ~252 lines
**Sections:**
- Page header
- 3 contact info cards (Email, Phone, Location)
- Contact form with fields:
  * Name, Email, Phone
  * Service of Interest dropdown
  * Budget Range dropdown
  * Message textarea
  * Terms checkbox
- FAQ section with 6 questions
- Process/Next Steps section
- Footer

**Key Features:**
- Client-side form validation
- Success/error messages
- All required fields
- Detailed FAQ section
- 4-step process visualization

## Stylesheets (1 file)

### `css/styles.css` - Main Stylesheet
**Size:** ~1,633 lines
**Organization:**
- Root variables and general styles
- Header and navigation
- Button styles
- Hero section
- Services section
- Why choose section
- About section
- Testimonials section
- Footer
- Page headers
- WhatsApp button
- CTA sections
- Services detail page
- Cases page
- Modal styles
- Contact page
- FAQ section
- Next steps section
- About page specific styles
- Animations
- Responsive design breakpoints

**Key Features:**
- CSS variables for theming
- Mobile-first approach
- Responsive breakpoints (768px, 480px)
- Smooth animations and transitions
- Flexbox and grid layouts
- Professional color scheme
- Hover effects and interactions

## JavaScript (1 file)

### `js/script.js` - Main JavaScript
**Size:** ~293 lines
**Functionality:**
1. Mobile menu toggle
2. Service details accordion toggle
3. Contact form handling with validation
4. Case filtering by category
5. Case modal popup management
6. Active navigation link highlighting
7. Smooth scrolling for anchor links
8. Intersection Observer for scroll animations
9. Animation injection into CSS

**Key Features:**
- Event listeners for all interactions
- Form validation logic
- Case data array with all case information
- Modal open/close functionality
- Dynamic HTML manipulation
- Accessibility considerations

## Images (1 file)

### `images/placeholder.jpg`
**Size:** Professional placeholder image
**Usage:** Used throughout the site as placeholder for:
- Hero image
- About section image
- Team member photos
- Case study thumbnails
**Note:** Replace with actual project images

## Configuration Files (4 files)

### `README.md` - Project Documentation
**Size:** ~196 lines
**Contents:**
- Feature list
- Pages included
- File structure
- Quick start instructions
- Local development guide
- GitHub Pages deployment options
- Customization instructions
- Browser support info
- Performance notes
- SEO optimization
- JavaScript features
- Tips for success

### `DEPLOYMENT.md` - Deployment Guide
**Size:** ~250 lines
**Contents:**
- Prerequisites
- 6-step deployment process
- GitHub Pages setup
- Common issues and solutions
- Making updates
- Custom domain setup
- Git GUI alternative
- Google Analytics setup
- Contact form email setup
- SSL/HTTPS info
- Performance tips
- Backup instructions
- Next steps

### `.gitignore` - Git Configuration
**Contents:**
- IDE files (.vscode, .idea)
- OS files (.DS_Store, Thumbs.db)
- Log files
- Node modules
- Environment variables
- Temporary files
- Backup files

### `FILES.md` - This File
**Contents:** Complete project file reference

## Summary Statistics

| Category | Count | Details |
|----------|-------|---------|
| HTML Pages | 5 | Home, Services, About, Cases, Contact |
| CSS Files | 1 | 1,633 lines of styling |
| JavaScript Files | 1 | 293 lines of functionality |
| Image Files | 1 | Placeholder image |
| Documentation | 3 | README, DEPLOYMENT, FILES |
| Config Files | 1 | .gitignore |
| **Total Files** | **12** | Ready for deployment |

## Total Code Statistics

- **HTML:** ~1,300 lines across 5 pages
- **CSS:** ~1,633 lines
- **JavaScript:** ~293 lines
- **Total Code:** ~3,226 lines
- **Documentation:** ~696 lines

## Colors Used

| Color | Value | Usage |
|-------|-------|-------|
| Primary Black | #000000 | Headers, text, buttons |
| Electric Blue | #00A8FF | Accent, highlights, links |
| Light Gray | #f5f5f5 | Section backgrounds |
| White | #ffffff | Main background |
| Dark Gray | #666666 | Body text |
| Border Gray | #e0e0e0 | Borders |

## Fonts Used

- **System Font Stack**: Uses native system fonts for best performance
  - macOS: San Francisco
  - Windows: Segoe UI
  - Android: Roboto
  - Linux: Ubuntu
  - Fallback: -apple-system, BlinkMacSystemFont, sans-serif

## Responsive Breakpoints

- **Desktop:** 1200px+ (full layout)
- **Tablet:** 768px - 1199px (optimized columns)
- **Mobile:** Below 768px (stacked layout)
- **Small Mobile:** Below 480px (minimal padding)

## Key Features Implemented

✅ Fully responsive design
✅ Mobile hamburger menu
✅ Interactive service toggles
✅ Case study filtering
✅ Modal popups for cases
✅ Contact form with validation
✅ Smooth scrolling
✅ Animations on scroll
✅ WhatsApp integration
✅ Professional styling
✅ SEO optimized
✅ Fast loading
✅ No dependencies
✅ GitHub Pages ready

## How to Use This Project

1. **Download:** Get all files to your computer
2. **Customize:** Update content, images, and contact info
3. **Test:** Open index.html in browser to preview
4. **Deploy:** Follow DEPLOYMENT.md for GitHub Pages setup
5. **Maintain:** Update files as needed and push to GitHub

## File Dependencies

```
index.html ─┬─ css/styles.css
            └─ js/script.js
            └─ images/placeholder.jpg

services.html ─┬─ css/styles.css
               └─ js/script.js

about.html ─┬─ css/styles.css
            └─ js/script.js
            └─ images/placeholder.jpg

cases.html ─┬─ css/styles.css
            └─ js/script.js
            └─ images/placeholder.jpg

contact.html ─┬─ css/styles.css
              └─ js/script.js
```

## Quick Reference

**To view locally:** Open `index.html` in any browser
**To deploy:** Follow `DEPLOYMENT.md`
**To customize:** Edit HTML files, update `css/styles.css`
**To add features:** Modify `js/script.js`

---

All files are production-ready and optimized for deployment!

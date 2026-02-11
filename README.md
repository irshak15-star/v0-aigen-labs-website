# Aigen Labs - Website

A modern, responsive website for Aigen Labs marketing agency built with pure HTML, CSS, and JavaScript. Perfect for GitHub Pages deployment.

## Features

✨ **Fully Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
🚀 **Fast & Lightweight** - Pure HTML, CSS, and JavaScript with no dependencies
📱 **Mobile Menu** - Smooth mobile navigation with hamburger menu
🎨 **Modern Design** - Clean, professional design with smooth animations
📧 **Contact Form** - Functional contact form with validation
🔍 **Service Details** - Interactive service cards with expandable details
📷 **Case Studies** - Filterable portfolio with case study modals
💬 **WhatsApp Integration** - Floating WhatsApp button for quick contact
📊 **Team & Stats** - Showcase team members and company statistics
❓ **FAQ Section** - Comprehensive FAQ section on contact page

## Pages Included

- **index.html** - Home page with hero, services, about, testimonials
- **services.html** - Detailed service offerings
- **about.html** - Company story, mission, vision, team, stats
- **cases.html** - Portfolio with filterable case studies
- **contact.html** - Contact form, FAQ, and process information

## File Structure

```
project/
├── index.html              # Home page
├── services.html           # Services page
├── about.html              # About page
├── cases.html              # Cases/Portfolio page
├── contact.html            # Contact page
├── css/
│   └── styles.css          # Main stylesheet (1600+ lines)
├── js/
│   └── script.js           # JavaScript functionality
├── images/
│   └── placeholder.jpg     # Placeholder images
├── README.md               # This file
└── .gitignore              # Git ignore file
```

## Quick Start

### Local Development

1. Clone or download the project
2. Open `index.html` in your browser
3. No build process or dependencies required!

### Deployment on GitHub Pages

#### Option 1: Using GitHub UI

1. Push the project to a GitHub repository
2. Go to repository **Settings** → **Pages**
3. Under "Source", select `main` branch (or your main branch)
4. Select `/root` folder (or `/docs` if files are in docs folder)
5. Click **Save**
6. Your site will be live at `https://yourusername.github.io/repository-name`

#### Option 2: Using Git Commands

```bash
# Navigate to your project folder
cd path/to/project

# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - Aigen Labs website"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/repository-name.git

# Push to GitHub
git push -u origin main
```

## Customization

### Update Company Information

Edit the contact details in all HTML files:
- Email: `hello@aigenlabs.com` → your email
- Phone: `+1 (234) 567-890` → your phone
- Location: `San Francisco, CA` → your location
- WhatsApp number in the floating button link

### Update Images

Replace placeholder images in the `images/` folder:
- `placeholder.jpg` - Used throughout the site
- Update image paths in HTML files from `/images/placeholder.jpg` to your actual images

### Customize Colors

Edit CSS variables in `css/styles.css` (lines ~18-30):

```css
:root {
    --primary-color: #000000;      /* Black */
    --secondary-color: #00A8FF;    /* Electric Blue */
    --text-dark: #000000;
    --bg-light: #f5f5f5;
    /* ... more variables ... */
}
```

### Update Services

Edit service descriptions in:
- `index.html` - Service cards section
- `services.html` - Service detail sections

### Add More Case Studies

1. Add new case card HTML in `cases.html`
2. Add case data to `casesData` array in `js/script.js`
3. Update the `openCaseModal()` function

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Fully optimized** - No external dependencies or frameworks
- **Fast loading** - Minified assets, efficient CSS
- **Mobile first** - Responsive design approach
- **Accessibility** - Semantic HTML, proper ARIA labels

## SEO Optimization

- ✅ Proper meta tags on all pages
- ✅ Semantic HTML structure
- ✅ Mobile-responsive design
- ✅ Fast page load times
- ✅ Structured content

## JavaScript Features

- Mobile menu toggle
- Service details accordion
- Contact form validation
- Case study filtering
- Modal popups
- Intersection Observer for animations
- Smooth scrolling

## Support

For issues or questions:
1. Check the code comments in HTML and CSS
2. Review the JavaScript in `js/script.js`
3. Ensure all file paths are correct
4. Test in different browsers

## License

This website template is provided as-is for use by Aigen Labs.

## Tips for Success

1. **Add Real Images** - Replace all `placeholder.jpg` with real business images
2. **Update Content** - Customize all text to match your brand
3. **Add Your Logo** - Create a proper logo instead of text-based logo
4. **Optimize Images** - Compress images to improve load time
5. **Set Up Email** - Implement backend email service for contact form
6. **Add Analytics** - Integrate Google Analytics for tracking
7. **SSL Certificate** - GitHub Pages provides free HTTPS

## Contact Form Note

The contact form currently shows success/error messages on the front-end. To actually send emails, you'll need to:
- Use a service like Formspree (https://formspree.io)
- Use EmailJS (https://www.emailjs.com)
- Set up a backend API

Example using Formspree:
1. Update form action to: `https://formspree.io/f/YOUR_FORM_ID`
2. Change form method to: `method="POST"`

---

Built with ❤️ for Aigen Labs

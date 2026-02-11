# Quick Start Guide - Aigen Labs Website

Get your website live in 5 minutes!

## Option 1: Instant Preview (30 seconds)

Just want to see it work? Open in your browser:
```
Open → index.html (double-click it)
```

Done! Navigate between pages and test features.

## Option 2: Deploy to GitHub Pages (5 minutes)

### Step A: GitHub Setup (2 minutes)

1. Go to https://github.com/new
2. Enter name: `aigenlabs-website`
3. Choose "Public"
4. Click "Create repository"
5. Copy the repository URL

### Step B: Upload Your Files (3 minutes)

**Using GitHub Web Interface (No command line needed):**

1. Click "uploading an existing file"
2. Drag & drop ALL project files (or click to browse)
3. Commit with message: "Initial commit"
4. Go to Settings → Pages
5. Select `main` branch, `/root` folder
6. Save

**Or using Git Command Line:**

```bash
cd path/to/your/project
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git branch -M main
git push -u origin main
```

### Step C: Enable GitHub Pages (30 seconds)

1. Repository Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` / root folder
4. Save

✅ **Your site is now LIVE!** 

Access it at: `https://yourusername.github.io/aigenlabs-website`

---

## Customization Checklist (Must Do)

- [ ] Update email: `hello@aigenlabs.com` → your email
- [ ] Update phone: `+1 (234) 567-890` → your phone  
- [ ] Update location: `San Francisco, CA` → your city
- [ ] Update WhatsApp number in floating button
- [ ] Replace placeholder images with real photos
- [ ] Update company name if needed
- [ ] Customize colors in `css/styles.css` if desired

## File Locations to Update

**Contact Info (in all HTML files):**
- Email: `hello@aigenlabs.com`
- Phone: `+1 (234) 567-890`
- Location: `San Francisco, CA`

**WhatsApp Button:**
- File: All HTML files
- Look for: `https://wa.me/1234567890`
- Replace: `1234567890` with your WhatsApp number

**Images:**
- Folder: `/images/`
- Replace: `placeholder.jpg` with your photos

**Colors:**
- File: `css/styles.css` (around line 18)
- Primary: `#000000` (black)
- Secondary: `#00A8FF` (blue)

## Common Tasks

### Add New Service
1. Edit `services.html`
2. Add new service card HTML
3. Add service to JavaScript array in `js/script.js`

### Update Team Members
1. Edit `about.html`
2. Update team member names and roles
3. Replace team images

### Add Case Study
1. Edit `cases.html` (add HTML card)
2. Edit `js/script.js` (add case data)
3. Replace case image

### Change Colors
Edit `css/styles.css` line ~18-30:
```css
:root {
    --primary-color: #000000;    /* Change this */
    --secondary-color: #00A8FF;  /* Change this */
    /* ... other colors ... */
}
```

## Testing Checklist

- [ ] All pages load correctly
- [ ] Navigation menu works
- [ ] Mobile menu hamburger works
- [ ] Contact form validates
- [ ] Service toggles work
- [ ] Case filter works
- [ ] WhatsApp button links correctly
- [ ] Images display
- [ ] Links navigate correctly
- [ ] Responsive on mobile

## Troubleshooting

**Issue: Pages not showing on GitHub?**
- Wait 2-3 minutes for build
- Hard refresh: Ctrl+Shift+R
- Check Settings → Pages is enabled

**Issue: CSS/images not loading?**
- Check file paths use `/css/` and `/images/`
- Ensure files are in correct folders
- Try hard refresh

**Issue: Form not working?**
- Check browser console (F12) for errors
- Form currently shows success message only
- See DEPLOYMENT.md for email setup

**Issue: Mobile menu not working?**
- Check `js/script.js` is loading
- Look for errors in browser console

## Ready to Deploy?

1. ✅ Customize contact information
2. ✅ Add your own images
3. ✅ Follow Step-by-step deployment above
4. ✅ Test everything works
5. ✅ Share your live website!

## Next Steps After Launch

1. Set up email for contact form (see DEPLOYMENT.md)
2. Add Google Analytics (see DEPLOYMENT.md)
3. Get custom domain (optional)
4. Update website regularly with new content
5. Monitor traffic and make improvements

## Full Documentation

- **README.md** - Complete feature list
- **DEPLOYMENT.md** - Detailed setup guide
- **FILES.md** - All file descriptions
- **This file** - Quick reference

## Support

For issues:
1. Check browser console: F12 → Console tab
2. Review README.md and DEPLOYMENT.md
3. Visit GitHub Pages documentation
4. Check file paths and spelling

---

**Your professional website is ready to go! 🚀**

Upload to GitHub and share with the world.

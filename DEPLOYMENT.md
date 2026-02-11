# Aigen Labs Website - GitHub Pages Deployment Guide

This guide walks you through deploying your Aigen Labs website to GitHub Pages in minutes.

## Prerequisites

- GitHub account (free at https://github.com)
- Git installed on your computer (https://git-scm.com/download)
- Your website files ready

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Enter repository name (e.g., `aigenlabs-website` or `portfolio`)
3. Choose "Public" (required for GitHub Pages free tier)
4. **Do NOT initialize** with README, .gitignore, or license (we have these)
5. Click **Create repository**

## Step 2: Set Up Git Locally

Open your terminal/command prompt and navigate to your project folder:

```bash
cd /path/to/your/project
```

Initialize git and configure:

```bash
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

## Step 3: Add Files to Git

Add all project files:

```bash
git add .
```

Create your first commit:

```bash
git commit -m "Initial commit - Aigen Labs website"
```

## Step 4: Push to GitHub

Copy the repository URL from GitHub (should look like `https://github.com/yourusername/repository-name.git`)

Add the remote and push:

```bash
git remote add origin https://github.com/yourusername/repository-name.git
git branch -M main
git push -u origin main
```

Enter your GitHub credentials when prompted.

## Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Click **Pages** in the left sidebar
4. Under "Build and deployment":
   - **Source**: Select `Deploy from a branch`
   - **Branch**: Select `main` and `/root` folder
5. Click **Save**

GitHub will now build and deploy your site. This takes about 1-2 minutes.

## Step 6: View Your Live Website

Your site will be available at:
```
https://yourusername.github.io/repository-name
```

For example: `https://john-smith.github.io/aigenlabs-website`

**Note:** If you're using a custom domain or organization page, the URL will be different.

## Common Issues & Solutions

### Issue: Site shows 404 error
**Solution:** 
- Make sure GitHub Pages is enabled in Settings → Pages
- Verify the branch is set to `main` and folder is `/root`
- Wait 2-3 minutes for GitHub to build the site

### Issue: CSS/JS files not loading
**Solution:**
- Ensure file paths in HTML are correct
- Paths should be `/css/styles.css` and `/js/script.js`
- Check the browser console (F12) for 404 errors

### Issue: Changes not appearing online
**Solution:**
- Hard refresh in browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Wait 1-2 minutes for GitHub to rebuild
- Clear browser cache

### Issue: Images not showing
**Solution:**
- Ensure images are in the `/images/` folder
- Check image paths use `/images/filename.jpg`
- GitHub is case-sensitive for file paths on Linux servers

## Making Updates

Every time you make changes:

1. Make your edits to HTML/CSS/JS files
2. Stage and commit:
   ```bash
   git add .
   git commit -m "Description of changes"
   ```
3. Push to GitHub:
   ```bash
   git push
   ```
4. Wait 1-2 minutes for the site to update

## Custom Domain (Optional)

To use your own domain (e.g., aigenlabs.com):

1. Go to your repository Settings → Pages
2. Under "Custom domain", enter your domain
3. Click Save
4. Update your domain's DNS settings to point to GitHub Pages:
   - Add A record pointing to: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Or add CNAME record pointing to: `yourusername.github.io`
5. Wait 24 hours for DNS to propagate

## Using Git GUI (Alternative to Command Line)

If you prefer a graphical interface:

1. Download GitHub Desktop: https://desktop.github.com
2. Clone your repository
3. Make changes to files
4. Commit changes with a message
5. Push to origin

## Monitoring Site Analytics

Add Google Analytics:

1. Go to https://analytics.google.com
2. Create a new property
3. Get your tracking ID
4. Add this to the `<head>` of each HTML file:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_TRACKING_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'YOUR_TRACKING_ID');
   </script>
   ```

## Setting Up Contact Form Email

The current contact form validates but doesn't send emails. To enable email:

### Option 1: Formspree (Easiest)

1. Go to https://formspree.io
2. Sign up and create new form
3. Update the form in `contact.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" id="contactForm">
   ```
4. Remove the JavaScript form handling or keep both for validation

### Option 2: EmailJS

1. Go to https://www.emailjs.com
2. Sign up and get API credentials
3. Add EmailJS script to contact.html
4. Update the JavaScript to send emails

### Option 3: Backend Service

Set up a simple backend using:
- Node.js + Express
- Python + Flask
- AWS Lambda
- Google Cloud Functions

## SSL/HTTPS

GitHub Pages automatically provides HTTPS for all sites - no additional setup needed!

## Performance Tips

1. **Optimize Images:** Compress images before uploading
2. **Minimize CSS/JS:** Remove unused code
3. **Lazy Load Images:** Add `loading="lazy"` to image tags
4. **Cache Busting:** Add version numbers to CSS/JS for updates: `style.css?v=1.1`

## Backup Your Work

Always keep a backup:

```bash
# Create a local backup
git clone https://github.com/yourusername/repository-name.git backup/

# Or download ZIP from GitHub
```

## Next Steps

1. ✅ Deploy website
2. 📸 Replace placeholder images
3. ✏️ Update content with your information
4. 💌 Set up email for contact form
5. 📊 Add Google Analytics
6. 🎨 Customize colors and branding
7. 📱 Test on mobile devices
8. 🔍 Submit to Google Search Console

## Resources

- GitHub Pages Docs: https://pages.github.com
- Git Basics: https://git-scm.com/doc
- Markdown Guide: https://www.markdownguide.org
- HTML5 Reference: https://developer.mozilla.org/en-US/docs/Web/HTML

## Support

If you encounter issues:
1. Check the GitHub status page: https://www.githubstatus.com
2. Review GitHub Pages documentation
3. Check browser console for errors (F12)
4. Verify file permissions and paths

---

**Your website is now live and accessible to the world! 🎉**

For questions or updates, refer to the README.md file.

# Deploying Azher Ali Studio to Hostinger (`public_html`)

This project is pre-configured for direct static deployment to Hostinger shared hosting (`public_html`).

## Step 1: Build the Production Bundle
Run:
```bash
npm run build
```
This creates a ready-to-upload `dist/` folder containing:
- `index.html` (with relative `./assets/...` paths)
- `assets/` (minified JS & CSS bundles)
- `.htaccess` (Apache SPA fallback, gzip compression, caching & security headers)

## Step 2: Upload to Hostinger `public_html`
1. Log in to **Hostinger hPanel** → **Websites** → **Manage** → **File Manager**.
2. Open the **`public_html`** folder.
3. Upload **all contents inside `dist/`** (including hidden file `.htaccess`) directly into `public_html/`.
   - Make sure `index.html` and `.htaccess` sit directly at `public_html/index.html` and `public_html/.htaccess`.
   - In File Manager, enable **Show hidden files** if you don't see `.htaccess`.

## Step 3: Firebase Authorized Domain (for Google Sign-In)
If you use the Google Sign-In enquiry tracker on your custom domain (`www.azherali.com`):
1. Open the **Firebase Console** → **Authentication** → **Settings** → **Authorized domains**.
2. Click **Add domain** and add `azherali.com` and `www.azherali.com`.
3. WhatsApp links and all portfolio/service/pricing sections work immediately with zero domain configuration.

## Step 4: Replace Portrait & Placeholders
Sign in on the live site with the admin Google account to:
- Paste Muhammad Azhar Ali's portrait photo URL (replaces the default portrait frame in Hero & About).
- Add real client testimonials and remove sample placeholders.
- Add or manage portfolio projects and social media links.

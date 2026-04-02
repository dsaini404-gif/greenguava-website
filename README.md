# Green Guava Tech Labs — Official Website

**greenguavatechlabs.com** · Quantum-Secure. Robotics-Ready. Future-Built.

Built with **Next.js 14** · **React 18** · **Tailwind CSS** · **Node.js API Routes**

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, services preview, about snippet |
| `/about` | Founder profile (Deepti Saini), mission, 5-year roadmap |
| `/services` | All 8 service domains |
| `/research` | All 6 active research proposals |
| `/blog` | Blog & insights |
| `/careers` | Open positions |
| `/contact` | Contact form with Node.js API route |

---

## Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables template
cp .env.example .env.local
# Edit .env.local with your values (optional for contact form email)

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000
```

---

## Deploy to GitHub Pages

### Step 1 — Create GitHub Account
1. Go to **https://github.com** and click **Sign up**
2. Enter your email, create a password, choose username (e.g. `deepti-saini` or `greenguavatechlabs`)
3. Verify your email and complete setup

### Step 2 — Create the Repository
1. Click the **+** icon (top right) → **New repository**
2. Name it: `greenguava-tech-labs`
3. Set to **Public** (required for free GitHub Pages)
4. Do NOT initialize with README (you already have one)
5. Click **Create repository**

### Step 3 — Push Your Code
Open Terminal (Mac/Linux) or Command Prompt (Windows) in the project folder:

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit — Green Guava Tech Labs website"

# Connect to GitHub (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/greenguava-tech-labs.git
git branch -M main
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select **GitHub Actions**
4. The deploy workflow runs automatically on every push to `main`
5. Your site will be live at: `https://YOUR_USERNAME.github.io/greenguava-tech-labs/`

### Step 5 — Connect Your Custom Domain (greenguavatechlabs.com)
1. In GitHub Pages settings, enter `greenguavatechlabs.com` under **Custom domain**
2. In your domain registrar (GoDaddy, Namecheap, etc.), add these DNS records:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR_USERNAME.github.io |

3. Check **Enforce HTTPS** in GitHub Pages settings
4. DNS propagation takes 24–48 hours

---

## Enable Contact Form Email (Optional)

The contact form works out of the box (logs submissions to server console).
To receive emails, configure your SMTP settings in `.env.local`:

```bash
CONTACT_EMAIL=deepti@greenguavatechlabs.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password  # Use Gmail App Password, not your real password
```

Then uncomment the nodemailer block in `pages/api/contact.js`.

> **Note:** For GitHub Pages (static export), API routes don't run. To use the contact form with email, deploy to **Vercel** instead (free, takes 2 minutes — see below).

---

## Deploy to Vercel Instead (Recommended for Contact Form)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts — your site will be live in ~60 seconds
```

Then add environment variables in the Vercel dashboard under Project → Settings → Environment Variables.

---

## Project Structure

```
greenguava-tech-labs/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Auto-deploy to GitHub Pages
├── components/
│   ├── Logo.jsx                # SVG logo + wordmark component
│   ├── Nav.jsx                 # Responsive navigation
│   ├── Footer.jsx              # Footer with links
│   └── Layout.jsx              # Page wrapper
├── pages/
│   ├── _app.jsx                # App entry + global styles
│   ├── _document.jsx           # HTML head, meta tags, fonts
│   ├── index.jsx               # Homepage
│   ├── about.jsx               # About — Deepti Saini, mission
│   ├── services.jsx            # 8 service domains
│   ├── research.jsx            # 6 research proposals
│   ├── blog.jsx                # Blog & insights
│   ├── careers.jsx             # Open positions
│   ├── contact.jsx             # Contact form
│   ├── 404.jsx                 # Custom 404 page
│   └── api/
│       └── contact.js          # Node.js API route
├── styles/
│   └── globals.css             # Global styles + Tailwind
├── public/
│   ├── logo.svg                # Green Guava Tech Labs logo
│   └── favicon.svg             # Browser favicon
├── .env.example                # Environment variables template
├── .gitignore
├── next.config.js              # Next.js + GitHub Pages config
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Tech Stack

- **Framework:** Next.js 14 (React 18)
- **Styling:** Tailwind CSS + custom CSS variables
- **API:** Node.js API Routes (Next.js built-in)
- **Fonts:** Cormorant Garamond (display) + DM Sans (body) + DM Mono
- **Deployment:** GitHub Pages (static) or Vercel (full-stack)
- **CI/CD:** GitHub Actions (auto-deploy on push to main)

---

## Founded by Deepti Saini

DBA Candidate · Researcher · Founder, Green Guava Inc.  
Specializations: Post-Quantum Cryptography · Quantum Computing · Robotics & Autonomous Systems

© 2025 Green Guava Inc. · greenguavatechlabs.com

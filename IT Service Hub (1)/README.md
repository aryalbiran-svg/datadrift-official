# Data Drift Pvt Ltd - Website

A comprehensive IT consulting company website built with React, TypeScript, and Tailwind CSS. Features a complete admin dashboard for managing client inquiries, projects, services, and team members.

## 🚀 Features

- **Modern Corporate Design** - Professional blue-to-cyan gradient theme
- **Complete Admin Dashboard** with 9 management sections:
  - Client inquiry management with status tracking
  - Admin user management (master admin privileges)
  - Projects portfolio management
  - Client testimonials management
  - Team members management
  - Services content editing
  - About page content editing
  - Contact information editing
- **Authentication System** - Email OTP verification for admin access
- **Responsive Design** - Optimized for all devices
- **Smooth Animations** - Professional fade-in, slide, and hover effects
- **Database Integration** - Devv SDK for data persistence

## 📋 Prerequisites

- Node.js 18+ and npm
- Devv AI account (for backend services)

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/data-drift-website.git
   cd data-drift-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   - The project uses Devv SDK for backend services
   - Database tables are already configured in the code
   - No additional API keys needed for core functionality

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Navigate to `http://localhost:5173`

## 🏗️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui components
- **State Management:** Zustand
- **Routing:** React Router
- **Icons:** Lucide React
- **Backend:** Devv SDK (Auth, Database)

## 👨‍💼 Admin Access

**Master Admin Email:** biran8062@gmail.com

The master admin can:
- Grant/revoke admin access to team members
- Manage all website content
- View and manage all client inquiries

**To log in as admin:**
1. Go to `/login` page
2. Enter your admin email
3. Check your email for the OTP code
4. Enter the code to access the dashboard

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # shadcn/ui components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ProtectedRoute.tsx
├── pages/           # Route pages
│   ├── HomePage.tsx
│   ├── ServicesPage.tsx
│   ├── AboutPage.tsx
│   ├── ContactPage.tsx
│   ├── LoginPage.tsx
│   ├── AdminPage.tsx
│   └── NotFoundPage.tsx
├── store/           # Zustand state management
│   └── auth-store.ts
├── hooks/           # Custom React hooks
└── lib/             # Utility functions
```

## 📊 Database Tables

The project uses 8 database tables:
- `inquiries` - Client contact form submissions
- `admin_users` - Admin access management
- `services_content` - Editable service offerings
- `about_content` - About page sections
- `contact_info` - Contact information
- `projects` - Projects portfolio
- `clients` - Client testimonials
- `team_members` - Team member profiles

## 🚀 Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify
```

### Option 3: Your Own Server
```bash
npm run build
# Upload the 'dist' folder to your web server
```

**Important:** The "Made by Devv AI" branding visible in preview will NOT appear when you deploy yourself.

## 📞 Company Contact

- **Email:** driftdata3@gmail.com
- **Phone:** +977 9807102898
- **Address:** Budhanilkantha 5, Kathmandu, Nepal
- **Instagram:** [@datadrift2072](https://www.instagram.com/datadrift2072/)
- **Founded:** 2024

## 📝 Documentation

- `.devv/STRUCTURE.md` - Project architecture documentation
- `.devv/TODO.md` - Development task tracking (if any)
- `QA_TESTING_REPORT.md` - Comprehensive testing documentation
- `TESTING_GUIDE.md` - User testing guide
- `INQUIRIES_FIX.md` - Troubleshooting guide

## 🔧 Development

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

**Lint code:**
```bash
npm run lint
```

## 🐛 Troubleshooting

**Inquiries not showing in admin dashboard?**
- Check the INQUIRIES_FIX.md document for detailed troubleshooting steps
- Ensure you're logged in as an authorized admin

**Can't receive OTP email?**
- Check spam/junk folder
- Verify email address is correct
- Wait 60 seconds before requesting a new code

**Logo images not loading?**
- Currently using Devv CDN URLs
- For self-hosting, replace URLs in Navbar.tsx and Footer.tsx

## 📄 License

This project is proprietary software owned by Data Drift Pvt Ltd.

## 🤝 Contributing

This is a private company website. For internal contributions, contact the development team.

---

**Built with ❤️ by Data Drift Pvt Ltd**

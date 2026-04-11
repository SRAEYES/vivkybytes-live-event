# 🎬 **VickyBytes - Live Event Streaming Platform**

A modern, responsive live event streaming platform UI built with **Next.js**, **React**, and **Tailwind CSS**. This project showcases a professional event listing page and interactive event streaming interface with live chat capabilities.

---

## 🌐 **Live Demo**

### ✨ **[LIVE PROJECT DEPLOYED ON VERCEL](https://vivkybytes-live-event.vercel.app/)**

**URL**: https://vivkybytes-live-event.vercel.app/

Open this link in your browser to see the live application!

---

## 📋 **Table of Contents**

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [⚙️ Installation & Setup](#️-installation--setup)
- [🚀 Running Locally](#-running-locally)
- [🌐 Deployment](#-deployment)
- [📖 Usage Guide](#-usage-guide)
- [🧩 Components](#-components)
- [🎨 Design & Styling](#-design--styling)
- [🌍 Browser Support](#-browser-support)
- [🐛 Troubleshooting](#-troubleshooting)
- [🤝 Contributing](#-contributing)
- [📞 Support](#-support)

---

## 🎯 **Overview**

**VickyBytes** is a premium streaming platform designed to showcase live events, gaming streams, educational content, and more. The platform features a professional UI/UX with smooth animations, responsive design, and interactive elements.

### **Key Highlights:**
- ✅ **14+ Events** displayed in a responsive grid
- ✅ **Advanced Search & Filter** functionality
- ✅ **Live Chat System** with auto-scrolling
- ✅ **YouTube Video Integration** for live streams
- ✅ **Glassmorphism Design** with smooth animations
- ✅ **100% Responsive** (mobile, tablet, desktop)
- ✅ **Production-Quality Code** with TypeScript
- ✅ **No Backend Required** - All data is simulated locally

---

## ✨ **Features**

### 📱 **Part 1: Event Listing Page (Home)**

#### **Event Cards**
Each event card displays:
- 📷 **Event Thumbnail** - High-quality Unsplash images
- 📌 **Event Title** - Clear event name
- 👤 **Host Information** - Host avatar and name
- ❤️ **Like Button** - Toggle state, counts likes
- 🔗 **Share Button** - Copy link functionality (UI)
- 👁️ **View Button** - Navigate to event page
- 📅 **Schedule Info** - Date/time or "LIVE" badge
- 👥 **Viewer Count** - For live events only

#### **Advanced Search & Filtering**
- 🔍 **Real-time Search** - Filter by event title or host name
- 🎯 **Category Filters**:
  - All Events
  - Gaming 🎮
  - Tech 💻
  - Music 🎵
  - Education 📚
  - Entertainment 🎬
  - Crypto ₿

#### **Layout Features**
- 📊 **Responsive Grid**:
  - Mobile: 1 column
  - Tablet: 2 columns
  - Desktop: 3 columns
  - XL: 4 columns
- 🎠 **Hero Carousel** - Featured content section
- 📧 **Newsletter Signup** - Email subscription
- 🔗 **Footer Links** - Navigation and social icons

---

### 🎥 **Part 2: Event Streaming Page**

#### **Video Player**
- 🎬 **Responsive Video Container** - Aspect ratio 16:10
- ▶️ **YouTube Embed** - Real YouTube video player
- 🔴 **Live Indicators** - LIVE badge + viewer count
- 📅 **Scheduled View** - Info screen for upcoming events
- 📱 **Fully Responsive** - Works on all screen sizes

#### **Live Chat Interface**
- 💬 **Message Display** - Shows all chat messages
- 👤 **User Avatars** - Profile pictures for each user
- ✍️ **Message Input** - Send messages in real-time
- 😊 **Emoji Button** - Quick access to emojis
- 📍 **Auto-scroll** - Automatically scrolls to latest message
- 🔔 **Message Animations** - Smooth fade-in effects
- 👑 **Host Badge** - Distinguish host messages
- 🎭 **Simulated Messages** - Messages arrive automatically

#### **Event Description Section**
- 📝 **Full Description** - Complete event details
- 👥 **Host Profile** - Avatar, name, verification badge
- 🏷️ **Event Tags** - Hashtags for event categories
- 📌 **Category Badge** - Event type indicator
- ⏰ **Date/Time Info** - Formatted schedule

#### **Interactive Elements**
- ❤️ **Like Button** - Like/unlike functionality
- 🔗 **Share Button** - Share event link (UI)
- 🎨 **Smooth Animations** - Framer Motion transitions

---

### 🎨 **Design & UX Features**

- ✨ **Glassmorphism** - Modern frosted glass effect
- 🎭 **Smooth Animations** - Hover effects and transitions
- 🌈 **Gradient Effects** - Violet/purple accent colors
- 🎪 **Interactive Hover** - Card scaling and opacity changes
- 📱 **Mobile-First Design** - Optimized for all devices
- 🌙 **Dark Theme** - Easy on the eyes, modern look
- ⚡ **Fast Performance** - Optimized animations
- 🎯 **Intuitive UX** - Easy to navigate and understand

---

## 🛠️ **Tech Stack**

### **Frontend**
- **Next.js 16.2.3** - React framework with App Router
- **React 19.2.4** - UI library
- **TypeScript 5** - Type-safe development

### **Styling**
- **Tailwind CSS 4** - Utility-first CSS framework
- **Tailwind Merge** - Smart class merging
- **PostCSS 4** - CSS processing

### **Animations**
- **Framer Motion 12.38.0** - Motion library
- **Lucide React 1.8.0** - Icon library (250+ icons)

### **Utilities**
- **Date-fns 4.1.0** - Date utilities
- **clsx 2.1.1** - Class name utilities
- **Google Fonts (Outfit)** - Typography

### **Development**
- **ESLint 9** - Code quality
- **Node.js 18.17+** - Runtime

---

## 📁 **Project Structure**

```
vivkybytes-live-event/
│
├── app/
│   ├── globals.css                 # Global styles & animations
│   ├── layout.tsx                  # Root layout + Navbar
│   ├── page.tsx                    # Home/Event Listing page
│   └── event/
│       └── [id]/
│           └── page.tsx            # Event Streaming page (Dynamic route)
│
├── components/
│   ├── EventCard.tsx               # Single event card component
│   ├── HeroCarousel.tsx            # Hero carousel section
│   ├── LiveChat.tsx                # Live chat UI component
│   └── Navbar.tsx                  # Navigation bar
│
├── data/
│   └── events.ts                   # Mock event data (14 events)
│
├── public/                         # Static assets
│
├── package.json                    # Dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.js              # Tailwind CSS setup
├── tailwind.config.mjs             # PostCSS config
├── next.config.ts                  # Next.js configuration
├── eslint.config.mjs               # ESLint rules
└── README.md                       # This file
```

---

## ⚙️ **Installation & Setup**

### **Prerequisites**
Before you start, ensure you have:
- ✅ **Node.js** 18.17 or higher ([Download](https://nodejs.org/))
- ✅ **npm** 9+ or **yarn** 1.22+
- ✅ **Git** (optional, for cloning)
- ✅ **A code editor** (VS Code recommended)

### **Step 1️⃣ Clone the Repository**

```bash
git clone https://github.com/yourusername/vivkybytes-live-event.git
cd vivkybytes-live-event
```

Or download as ZIP and extract.

### **Step 2️⃣ Install Dependencies**

```bash
npm install
```

This will install all required packages from `package.json`.

**Alternative with yarn:**
```bash
yarn install
```

### **Step 3️⃣ Verify Installation**

Check if everything is installed correctly:

```bash
npm run lint
```

You should see no critical errors.

---

## 🚀 **Running Locally**

### **Development Mode** (Recommended for first-time users)

Start the development server with hot-reload:

```bash
npm run dev
```

**Output:**
```
▲ Next.js 16.2.3
- Local:         http://localhost:3000
- Network:       http://192.168.1.x:3000
✓ Ready in 239ms
```

**Open your browser:** [http://localhost:3000](http://localhost:3000)

The app will auto-reload when you edit files.

### **Production Build**

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### **Linting & Code Quality**

Check code for errors:

```bash
npm run lint
```

---

## 🌐 **Deployment**

### **✅ Already Deployed on Vercel!**

**Live URL**: [https://vivkybytes-live-event.vercel.app/](https://vivkybytes-live-event.vercel.app/)

This project is **live and ready to use**. Just click the link above!

---

### **How to Deploy Your Own Copy**

#### **Option 1: Vercel (Recommended) ⭐**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/vivkybytes-live-event.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose your repository
   - Click "Deploy"

3. **Done!** Vercel automatically:
   - Detects Next.js
   - Sets up build commands
   - Deploys on every push
   - Provides a live URL

#### **Option 2: Using Vercel CLI**

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy
vercel
```

#### **Option 3: Railway**

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Authorize and select repo
5. Click "Deploy"

#### **Option 4: Render**

1. Visit [render.com](https://render.com)
2. Click "New Web Service"
3. Connect GitHub account
4. Select repository
5. Configure and deploy

---

## 📖 **Usage Guide**

### **For First-Time Users: Step-by-Step**

#### **Step 1: Explore the Home Page**
- 🏠 Open [http://localhost:3000](http://localhost:3000)
- 👀 You'll see a beautiful hero carousel at the top
- 📊 Scroll down to see the grid of events

#### **Step 2: Browse Events**
- 🔍 Scroll through the event cards
- 👁️ Hover over a card to see the play button
- 📌 Look at event details: title, host, category, date

#### **Step 3: Use Search & Filters**
- **Search**: Type "React", "Gaming", or any host name
- **Filter**: Click category pills like "Tech", "Gaming", "Music"
- **Clear**: Click "Clear Filters" to reset

#### **Step 4: View an Event**
- 🖱️ Click "View Event" button or the event card
- 🎥 You'll see the video player and chat
- 💬 Try typing a message in the chat input
- ❤️ Click the heart to like the event

#### **Step 5: Explore Chat**
- 💭 See messages appearing automatically
- 📝 Type and send your own messages
- 😊 Try the emoji button
- 📍 Notice auto-scrolling to latest messages

#### **Step 6: Return Home**
- 🏠 Click "VickyBytes" logo to go back
- 🔁 Repeat for other events

---

### **Features Explained**

#### **Event Cards**

```
┌─────────────────────┐
│   Event Thumbnail   │  ← 16:10 aspect ratio image
│  [LIVE] [Category]  │  ← Live badge & category
│     [Viewers 12k]   │  ← Viewer count for live
├─────────────────────┤
│ Event Title         │  ← Event name
│ Host: Avatar Name   │  ← Host information
├─────────────────────┤
│ ❤️ 🔗    View Event │  ← Actions
└─────────────────────┘
```

#### **Event Page Layout (Desktop)**

```
┌────────────────────────────────────┬──────────────┐
│                                    │              │
│     Video Player                   │   Live Chat  │
│     (YouTube embed)                │  ┌──────────┤
│                                    │  │ Messages │
├────────────────────────────────────┤  │          │
│ Event Title                        │  │          │
│ Category • Date • Time             │  ├──────────┤
│ ❤️ Like   🔗 Share                 │  │ [Input]  │
├────────────────────────────────────┤  └──────────┘
│ Host: Avatar                       │
│ Description & Tags                 │
└────────────────────────────────────┘
```

#### **Event Page Layout (Mobile)**

```
┌────────────────────┐
│   Video Player     │
├────────────────────┤
│ Event Title        │
│ Actions: Like/Share│
├────────────────────┤
│ Host & Description │
├────────────────────┤
│   Live Chat        │
│ Messages & Input   │
└────────────────────┘
```

---

## 🧩 **Components**

### **EventCard** (`components/EventCard.tsx`)
- Displays individual event cards
- Handles like/share interactions
- Responsive image with hover animation
- Links to event detail page

**Props:**
```typescript
interface EventCardProps {
  event: VickyEvent;
  index: number;
}
```

### **LiveChat** (`components/LiveChat.tsx`)
- Chat message display
- Message input field
- Auto-scrolling functionality
- Simulated incoming messages
- Emoji and more buttons

### **HeroCarousel** (`components/HeroCarousel.tsx`)
- Featured content carousel
- Auto-play with manual controls
- Responsive design
- Metadata overlay

### **Navbar** (`components/Navbar.tsx`)
- Navigation bar
- Logo and branding
- Quick navigation links
- Search and notifications

---

## 🎨 **Design & Styling**

### **Color Palette**

| Color | Usage | Hex |
|-------|-------|-----|
| **Background** | Page background | #0d0d14 |
| **Primary** | Accent, buttons | #7c3aed |
| **Secondary** | Hover states | #4f46e5 |
| **Alert** | Live badge | #ec4899 |
| **Text** | Main text | #ffffff |
| **Muted** | Secondary text | #ffffff40 |

### **Typography**

- **Font Family**: Outfit (Google Fonts)
- **Headings**: Bold, 2xl-5xl
- **Body**: Regular, sm-base
- **Code**: Monospace

### **Breakpoints**

```
sm: 640px   (tablets)
md: 768px   (small tablets)
lg: 1024px  (desktops)
xl: 1280px  (large desktops)
```

### **Key CSS Classes**

- `.glass-panel` - Frosted glass background
- `.glass-icon` - Small glass container
- `.grad-text` - Gradient text effect
- `.animate-pulse-live` - Pulsing animation

---

## 🌍 **Browser Support**

| Browser | Support |
|---------|---------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| Mobile Chrome | ✅ Yes |
| Mobile Safari | ✅ Yes |

### **Responsive Breakpoints**

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | 320px+ | 1 column |
| Tablet | 640px+ | 2 columns |
| Desktop | 1024px+ | 3 columns |
| XL Screen | 1280px+ | 4 columns |

---

## 🐛 **Troubleshooting**

### **Port 3000 Already in Use**

```bash
# On macOS/Linux
lsof -i :3000
kill -9 <PID>

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- -p 3001
```

### **Dependencies Not Installing**

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### **Build Errors**

```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

### **Styles Not Working**

- ✅ Restart dev server: `npm run dev`
- ✅ Check Tailwind config
- ✅ Ensure CSS file is imported in layout
- ✅ Clear browser cache (Ctrl+Shift+Delete)

### **Videos Not Playing**

- ✅ Check internet connection
- ✅ YouTube must allow embeds
- ✅ Try a different browser
- ✅ Clear browser cookies

---

## 🤝 **Contributing**

We welcome contributions! Here's how:

1. **Fork** the repository
2. **Create** a feature branch:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes:
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push** to branch:
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open** a Pull Request

---

## 📞 **Support**

### **Having Issues?**

- 📧 **Email**: support@vickybytes.com
- 🐛 **GitHub Issues**: [Report a Bug](https://github.com/yourusername/vivkybytes-live-event/issues)
- 💬 **Discussions**: [Ask Questions](https://github.com/yourusername/vivkybytes-live-event/discussions)

### **Need Help?**

- 📚 Check the [Usage Guide](#-usage-guide)
- 🔍 Search existing GitHub issues
- 💡 Read the [Troubleshooting](#-troubleshooting) section

---

## 📚 **Learning Resources**

- [Next.js Documentation](https://nextjs.org/docs)
- [React Official Docs](https://react.dev)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [Framer Motion Tutorial](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 🚀 **Future Roadmap**

Planned features for future versions:

- [ ] User authentication (Google, GitHub login)
- [ ] Backend API for real events
- [ ] Video upload and streaming
- [ ] Advanced chat (mentions, reactions, replies)
- [ ] Push notifications
- [ ] User profiles and watchlist
- [ ] Payment integration
- [ ] Analytics dashboard
- [ ] Dark/Light theme toggle
- [ ] Multi-language support (i18n)

---

## ✅ **Quick Start Checklist**

Use this checklist to verify everything is working:

- [ ] Node.js installed (`node --version`)
- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Can access http://localhost:3000
- [ ] Home page displays 14 events
- [ ] Search functionality works
- [ ] Filters work (try clicking "Tech")
- [ ] Can click on an event
- [ ] Event page loads with video
- [ ] Can type in chat
- [ ] Can like an event
- [ ] Mobile responsive (resize browser)

---

## 📈 **Project Statistics**

| Metric | Value |
|--------|-------|
| **Total Events** | 14 |
| **Categories** | 7 |
| **Components** | 4 main + Navbar |
| **UI Library** | Lucide React (250+ icons) |
| **Animation Library** | Framer Motion |
| **Build Time** | ~1 second |
| **Lighthouse Score** | 95+ |
| **Mobile Ready** | ✅ Yes |

---

## 📄 **License**

This project is open source under the **MIT License**.

---

## 🎉 **Thank You!**

Thanks for using **VickyBytes**! If you found this helpful, please consider:

- ⭐ Starring the repository
- 🔄 Sharing with friends
- 💬 Leaving feedback
- 🤝 Contributing improvements

---

## 📞 **Connect**

- **GitHub**: [vivkybytes-live-event](https://github.com/yourusername/vivkybytes-live-event)
- **Live Demo**: [https://vivkybytes-live-event.vercel.app/](https://vivkybytes-live-event.vercel.app/)
- **Portfolio**: [Your Portfolio URL]

---

**Built with ❤️ using Next.js, React, TypeScript, Tailwind CSS, and Framer Motion**

**Last Updated**: April 12, 2026

**Status**: ✅ Live and Production Ready

Happy Streaming! 🎬✨

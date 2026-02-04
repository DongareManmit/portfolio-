# Dongare Manmit - Portfolio Website

A storytelling portfolio website with a Neo-Brutalist Cyberpunk aesthetic, built with React and featuring advanced animations, terminal-style interactions, and a narrative-driven design.

## 🚀 Features

- **Hero's Journey Narrative Structure**: Portfolio presented as an immersive story
- **Terminal-Style Animations**: Typing effects, glitch animations, matrix background
- **Neo-Brutalist Design**: Bold typography, sharp contrasts, geometric layouts
- **Responsive Design**: Fully responsive across all devices
- **Interactive Elements**: Custom cursor, hover effects, smooth scrolling
- **Project Showcases**: Detailed case studies with impact metrics
- **Skills Visualization**: Animated skill bars with proficiency levels
- **Timeline**: Professional and educational journey

## 🎨 Design Aesthetic

**Theme**: Neo-Brutalist Tech Lab / Cyberpunk
**Colors**:
- Primary Background: `#0A0E27` (Deep Space Blue)
- Accent Cyan: `#00D9FF` (Code/Tech)
- Accent Purple: `#6C5CE7` (AI/Innovation)
- Alert Red: `#FF3B3B` (Security)

**Typography**:
- Display: JetBrains Mono (monospace, technical)
- Body: JetBrains Mono (consistency)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Quick Start

1. **Create React App**
```bash
npx create-react-app manmit-portfolio
cd manmit-portfolio
```

2. **Install Dependencies**
```bash
npm install lucide-react
```

3. **Replace Files**
- Replace `src/App.js` with the provided `portfolio.jsx`
- Update `src/index.css` with minimal reset (see below)

4. **Run Development Server**
```bash
npm start
```

The portfolio will be available at `http://localhost:3000`

## 📁 File Structure

```
manmit-portfolio/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js (portfolio.jsx)
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Customization Guide

### Update Personal Information

In `portfolio.jsx`, update these sections:

**Contact Information** (lines ~490-530):
```javascript
email: "manmitdongare1@gmail.com"
phone: "+91 7420015521"
location: "Dahanu, Palghar, Maharashtra"
github: "https://github.com/DongareManmit"
linkedin: "your-linkedin-url"
```

**Projects** (lines ~30-90):
```javascript
const projects = [
  {
    title: "YOUR PROJECT",
    description: "Your description",
    tech: ["React", "Node.js"],
    link: "your-project-link"
  }
]
```

**Skills** (lines ~92-103):
```javascript
const skills = [
  { name: "React.js", level: 90, category: "Frontend" },
  // Add or modify skills
]
```

### Color Scheme Customization

Update CSS variables in the `<style>` section:
```css
:root {
  --bg-primary: #0A0E27;
  --accent-primary: #00D9FF;
  --accent-secondary: #6C5CE7;
  /* Customize colors */
}
```

### Add New Sections

Follow this pattern:
```javascript
<section className="new-section" id="new-section">
  <div className="section-header">
    <div className="section-tag">// YOUR_SECTION.tsx</div>
    <h2 className="section-title">Section Title</h2>
  </div>
  {/* Your content */}
</section>
```

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'build' folder to Netlify
```

### GitHub Pages
```bash
npm install gh-pages --save-dev
```

Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Deploy:
```bash
npm run deploy
```

## 🎨 Font Setup

This portfolio uses **JetBrains Mono**. Add to `public/index.html`:

```html
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&display=swap" rel="stylesheet">
</head>
```

Or use system fonts by updating the CSS:
```css
font-family: 'Courier New', Consolas, monospace;
```

## 🔧 Troubleshooting

**Issue**: Icons not displaying
**Solution**: Ensure lucide-react is installed: `npm install lucide-react`

**Issue**: Fonts not loading
**Solution**: Add Google Fonts link to `index.html` or use system fonts

**Issue**: Animations not smooth
**Solution**: Check browser hardware acceleration is enabled

**Issue**: Mobile menu not working
**Solution**: Implement hamburger menu for mobile (not included in current version)

## 📱 Mobile Optimization

Current version includes responsive CSS. For better mobile experience, consider adding:
- Hamburger menu for navigation
- Touch-optimized interactions
- Reduced animation complexity on mobile

## 🎯 Performance Optimization

- **Images**: Compress all project images before adding
- **Code Splitting**: Implement React.lazy() for sections
- **Lighthouse Score**: Run audit and optimize based on results

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 🤝 Credits

**Design & Development**: Dongare Manmit
**Framework**: React
**Icons**: Lucide React
**Inspiration**: Neo-Brutalist design, Cyberpunk aesthetics

## 📞 Support

For questions or customization help:
- Email: manmitdongare1@gmail.com
- GitHub: [@DongareManmit](https://github.com/DongareManmit)

---

**Built with React • Fueled by Curiosity • Secured by Design**

© 2026 Dongare Manmit - Digital Architect & System Designer

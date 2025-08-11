# 🍽️ Gourmet Haven - React + Vite Dynamic CMS

A modern, responsive Content Management System for food companies built with React, Vite, and TailwindCSS. Features dynamic menu management, admin panel, and beautiful food-themed UI.

## ✨ Features

### 🎯 Core Functionality
- **Dynamic Menu System**: Auto-updating categories and products
- **Admin Panel**: Secure authentication and management interface
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Real-time Updates**: Menu changes reflect immediately across the site

### 🏪 Public Features
- **Homepage**: Hero section, featured products, category showcase
- **Menu Page**: Filterable product listing with search and sorting
- **Product Details**: Comprehensive product information and ordering
- **Static Pages**: About, Contact, Offers, Delivery information
- **Dynamic Navigation**: Smart dropdown menu with categories and products

### 🔐 Admin Features
- **Dashboard**: Statistics, quick actions, recent activity
- **Category Management**: CRUD operations for food categories
- **Product Management**: Full product lifecycle management
- **Authentication**: Secure admin login system

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS with custom design system
- **State Management**: Zustand with persistence
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Fonts**: Google Fonts (Playfair Display + Inter)

## 🎨 Design System

### Colors
- **Primary**: Warm orange tones (#f2751a)
- **Secondary**: Fresh green (#22c55e)
- **Accent**: Vibrant purple (#d946ef)
- **Warm**: Golden yellow (#eab308)

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Inter (body text)

### Components
- Custom button variants (primary, secondary, outline)
- Responsive cards with hover effects
- Smooth animations and transitions
- Mobile-optimized layouts

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation with dynamic menu
│   ├── Footer.jsx      # Site footer
│   ├── Layout.jsx      # Main layout wrapper
│   ├── ProductCard.jsx # Product display component
│   ├── CategoryCard.jsx # Category display component
│   ├── DynamicMenu.jsx # Smart dropdown navigation
│   └── ProtectedRoute.jsx # Admin route protection
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── Menu.jsx        # Product listing
│   ├── ProductDetail.jsx # Individual product view
│   ├── About.jsx       # Company information
│   ├── Contact.jsx     # Contact form
│   ├── Offers.jsx      # Special promotions
│   ├── Delivery.jsx    # Delivery information
│   ├── AdminLogin.jsx  # Admin authentication
│   ├── AdminDashboard.jsx # Admin overview
│   ├── AdminCategories.jsx # Category management
│   └── AdminProducts.jsx # Product management
├── store/              # State management
│   └── useStore.js     # Zustand store configuration
├── utils/              # Utility functions
│   └── seedData.js     # Sample data for development
└── App.jsx             # Main application component
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd food-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 🔐 Admin Access

### Demo Credentials
- **Username**: `admin`
- **Password**: `password`

### Admin Routes
- `/admin/login` - Authentication
- `/admin` - Dashboard
- `/admin/categories` - Category management
- `/admin/products` - Product management

## 📱 Responsive Design

The application is fully responsive with:
- **Mobile-first approach**
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly interactions**
- **Optimized navigation for mobile devices**

## 🎯 Key Features Explained

### Dynamic Menu System
The navigation automatically updates when admins modify categories or products. The dropdown menu intelligently displays:
- Active categories in order
- Available products under each category
- Real-time availability status

### Admin Panel
- **Dashboard**: Overview of business metrics
- **Category Management**: Organize menu structure
- **Product Management**: Full CRUD for menu items
- **Real-time Updates**: Changes reflect immediately

### State Management
Uses Zustand for lightweight, performant state management with:
- Persistent storage
- Computed values
- Optimistic updates
- Type-safe operations

## 🎨 Customization

### Colors
Modify `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: {
    500: '#your-color-here',
    // ... other shades
  }
}
```

### Fonts
Update Google Fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Components
All components use TailwindCSS classes and can be easily customized by modifying the component files.

## 📊 Performance Features

- **Code Splitting**: Route-based code splitting
- **Lazy Loading**: Components load on demand
- **Optimized Images**: Placeholder system for food images
- **Smooth Animations**: CSS-based animations for better performance

## 🔒 Security Features

- **Protected Routes**: Admin-only access to management features
- **Authentication State**: Persistent login sessions
- **Input Validation**: Form validation and sanitization
- **Secure Storage**: Local storage with state persistence

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy
The `dist/` folder contains the production build ready for deployment to:
- Vercel
- Netlify
- AWS S3
- Any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **TailwindCSS** for the utility-first CSS framework
- **Lucide** for beautiful, consistent icons
- **React Team** for the amazing framework
- **Vite** for the fast build tool

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Built with ❤️ for the food industry**

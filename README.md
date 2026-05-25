# Vibemaster - Luxury Watches E-commerce

🎉 A premium luxury watches e-commerce platform built with **Next.js**, **React**, and **Tailwind CSS**.

## 🚀 Features

- ✨ Modern, dark-themed UI with orange accents
- 🛍️ Product showcase with beautiful cards
- 👨‍💼 Admin panel for managing products
- 📱 Fully responsive design
- ⚡ Fast performance with Next.js
- 🎨 Tailwind CSS for styling

## 📦 Tech Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: JavaScript (with JSX)

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohammad369islam-collab/Vibemaster-.git
   cd Vibemaster-
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
vibemaster/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   ├── globals.css        # Global styles
│   ├── admin/
│   │   └── page.js        # Admin panel
│   └── products/
│       └── page.js        # Products page
├── components/
│   ├── Navbar.js          # Navigation bar
│   ├── Hero.js            # Hero section
│   └── ProductCard.js     # Product card component
├── public/                # Static files
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind config
└── next.config.js         # Next.js config
```

## 🎨 Customization

- **Colors**: Edit Tailwind classes (bg-orange-500, text-zinc-900, etc.)
- **Products**: Modify the `products` array in `app/page.js`
- **Admin**: Add backend integration in `app/admin/page.js`

## 📝 Pages

- **Home** (`/`) - Product showcase with hero section
- **Products** (`/products`) - Product listing page
- **Admin** (`/admin`) - Admin panel for adding products

## 🚀 Deployment

Deploy easily on **Vercel**:

```bash
npm install -g vercel
vercel
```

## 📄 License

MIT License - Free to use and modify

## 👨‍💻 Author

**mohammad369islam-collab**

---

**Happy coding! 🎉**

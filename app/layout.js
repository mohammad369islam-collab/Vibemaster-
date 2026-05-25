import './globals.css'

export const metadata = {
  title: 'Vibemaster - Luxury Watches',
  description: 'Premium luxury watches with modern style and powerful vibe.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  )
}

import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Magadh Soft Service - IT Solutions & Services',
  description: 'Leading IT company providing innovative software solutions, web development, mobile apps, and digital transformation services.',
  keywords: 'IT services, software development, web development, mobile apps, digital solutions',
  authors: [{ name: 'Magadh Soft Service' }],
  verification: {
    google: 'a0OjGHA0BDVYTYVTcooBo3oD0nMHzzihAhRIXLITrNs',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="a0OjGHA0BDVYTYVTcooBo3oD0nMHzzihAhRIXLITrNs"
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import './globals.css'

// Sans-serif untuk body
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
// Serif untuk heading
const merriweather = Merriweather({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-serif'
})

export const metadata: Metadata = {
  title: 'Publiqa - Content Platform',
  description: 'Editorial and Publishing SaaS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${merriweather.variable} font-sans bg-slate-50 text-slate-800 antialiased`}>
        {children}
      </body>
    </html>
  )
}
import type { Metadata } from 'next'
import { Inter, Cabin, Poppins } from 'next/font/google'
import './globals.css'  // ← Correct relative path

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const cabin = Cabin({
  subsets: ['latin'],
  variable: '--font-cabin',
})

const poppins = Poppins({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Grounded - Harm Reduction, Not Shame | Lifetime Founders Circle',
  description: 'The AI-powered tracker that helps you build a healthier relationship with substance use — without judgment. Join the Lifetime Founders Circle.',
  keywords: 'harm reduction, substance use, mindfulness, mental health, AI tracking',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cabin.variable} ${poppins.variable}`}>
      <body className="font-cabin bg-background text-text-primary">
        {children}
      </body>
    </html>
  )
}
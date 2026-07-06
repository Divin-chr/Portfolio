import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import { SmoothScroll } from '@/components/off/SmoothScroll'

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-display-next',
})
const body = Inter({ subsets: ['latin'], variable: '--font-body-next' })

export const metadata: Metadata = {
  title: 'TELIMBERE DIVIN — Design Engineer',
  description: 'Portfolio of TELIMBERE DIVIN. Building expressive, high-performance interfaces for the web.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}

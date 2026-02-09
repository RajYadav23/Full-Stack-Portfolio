import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),

  title: 'Sandesh Raj Yadav | MERN Stack Developer Portfolio',
  description:
    'B.Tech Computer Science student and MERN Stack Developer passionate about building scalable full-stack web applications and AI-powered solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Generative AI Chat Demo - DeepSeek',
  description: 'A demonstration of generative AI using DeepSeek LLM and AI SDK',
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


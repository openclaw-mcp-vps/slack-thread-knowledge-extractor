import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slack Thread Knowledge Extractor — Turn Slack threads into searchable knowledge',
  description: 'Converts important Slack thread discussions into structured knowledge base entries with automatic tagging. Built for engineering teams and startups.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4b4fa7d4-7f1b-4d75-a263-5b3b0433d23e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

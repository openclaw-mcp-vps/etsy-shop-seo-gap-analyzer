import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Etsy Shop SEO Gap Analyzer – Find Missing Keywords',
  description: 'Analyze competitor Etsy listings to uncover keyword gaps and SEO opportunities. Grow your Etsy shop faster with data-driven insights.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3acf7ba4-389e-46a8-b72a-8762ba1efb20"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

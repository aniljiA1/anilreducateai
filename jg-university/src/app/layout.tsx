import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JG University — Knowledge Beyond Books',
  description: 'JG University is a New Age Tech-Driven University in Ahmedabad offering MBA, BBA, MCA, BCA, B.Tech, B.Com and more programmes with UGC approval.',
  keywords: 'JG University, MBA Ahmedabad, BBA Gujarat, MCA college, best university Ahmedabad',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="overflow-x-hidden">{children}</body>
    </html>
  )
}

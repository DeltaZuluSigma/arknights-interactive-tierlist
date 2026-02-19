import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Arknights Interactive Tierlist',
  description: 'An Arknights interactive tierlist and linktree.',
  creator: 'DeltaZuluSigma',
  icons:{
    other:[
      {
        url: `/favicon.ico`,
        sizes: '128x128',
        type: 'image/ico'
      }
    ]
  }
}

export default function RootLayout({
  children
}: {
    children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
      <footer>
        All data and insight credited to <Link href="https://bsky.app/profile/aktierlist.bsky.social">Arknights Tier List Team</Link>
      </footer>
    </html>
  )
}
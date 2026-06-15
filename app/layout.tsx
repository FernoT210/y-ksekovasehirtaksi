import type { Metadata } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Yüksekova Şehir Taksi - 7/24 Güvenli ve Hızlı Ulaşım',
  description: 'Hotel Oslo LC Waikiki önü Şehir Taksi Durağı\'ndan 7/24 güvenilir taksi hizmeti. Deneyimli şoförlerimiz ve konforlu aracımız ile günün her saati hizmetinizdeyiz.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}

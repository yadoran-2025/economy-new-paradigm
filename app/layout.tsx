import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import { RealTimeProvider } from '@/components/shared/RealTimeProvider'
import './globals.css'

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-kr',
})

export const metadata: Metadata = {
  title: '경제 수업 협력 플랫폼',
  description: '사회 교사가 함께 만드는 새로운 경제수업',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} h-full`}>
      <body className="h-full font-sans antialiased" style={{ fontFamily: 'var(--font-noto-kr), sans-serif' }}>
        <RealTimeProvider>
          {children}
        </RealTimeProvider>
      </body>
    </html>
  )
}

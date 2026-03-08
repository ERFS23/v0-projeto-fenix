import type { Metadata } from 'next'
import { DM_Sans, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600']
})

const cormorantGaramond = Cormorant_Garamond({ 
  subsets: ["latin"],
  variable: '--font-cormorant',
  weight: ['400', '600', '700'],
  style: ['normal', 'italic']
})

export const metadata: Metadata = {
  title: 'Projeto FÊNIX — Apadrinhe uma Criança em Curitiba',
  description: '58 crianças em abrigos de Curitiba aguardam um padrinho. Seu apoio mensal transforma vidas com material educativo, espiritual e afeto.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${cormorantGaramond.variable} font-sans antialiased overflow-x-hidden`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CRM Laysa e Reis Imóveis',
  description: 'Gestão de leads da Laysa e Reis Imóveis — Kanban inteligente para corretores e gerentes.',
  keywords: ['CRM', 'imobiliária', 'leads', 'corretor', 'gestão', 'Laysa e Reis Imóveis'],
  icons: {
    icon: '/icon-laysa-reis.png',
    apple: '/icon-laysa-reis.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="antialiased font-sans bg-navy-950 text-slate-100">
        {children}
        <Toaster
          position="top-right"
          theme="dark"
          richColors
          toastOptions={{
            duration: 3000,
            classNames: {
              toast:
                'font-sans !bg-navy-900/80 !backdrop-blur-xl !border !border-white/10 !shadow-2xl !shadow-black/60 !rounded-xl',
            },
          }}
        />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CRM Imobiliária',
  description: 'Gestão de leads para imobiliárias — Kanban board inteligente para corretores e gerentes.',
  keywords: ['CRM', 'imobiliária', 'leads', 'corretor', 'gestão'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="antialiased bg-slate-50 text-slate-900">
        {children}
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            duration: 3000,
            classNames: {
              toast: 'font-sans',
            },
          }}
        />
      </body>
    </html>
  )
}

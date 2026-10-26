import Image from 'next/image'
import { cn } from '@/lib/utils'

export const BRAND = {
  name: 'Laysa e Reis Imóveis',
  shortName: 'Laysa e Reis',
  logo: '/logo-laysa-reis-transparent.png',
  icon: '/icon-laysa-reis.png',
  // Transparent logo crop is 1190 x 390
  logoWidth: 1190,
  logoHeight: 390,
} as const

interface BrandLogoProps {
  className?: string
  priority?: boolean
  /** Pixel width the logo is rendered at (height follows the aspect ratio). */
  width?: number
  glow?: boolean
}

export function BrandLogo({ className, priority, width = 360, glow = true }: BrandLogoProps) {
  const height = Math.round((width * BRAND.logoHeight) / BRAND.logoWidth)
  return (
    <Image
      src={BRAND.logo}
      alt={BRAND.name}
      width={width}
      height={height}
      priority={priority}
      sizes={`${width}px`}
      className={cn('h-auto select-none', glow && 'logo-glow', className)}
      style={{ width, maxWidth: '100%' }}
    />
  )
}

export function BrandIcon({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <Image
      src={BRAND.icon}
      alt={BRAND.name}
      width={size}
      height={size}
      className={cn('rounded-xl select-none', className)}
    />
  )
}

// Navigation items shared between Header and Footer
export const navItems = [
  {
    path: '/',
    labelKey: 'nav.about',
    icon: '/logos/about-us-icon.svg',
    lucideIcon: 'lucide:info'
  },
  {
    path: '/services',
    labelKey: 'nav.products',
    icon: '/logos/products-icon.svg',
    lucideIcon: 'lucide:briefcase'
  },
  {
    path: '/enterprise',
    labelKey: 'nav.enterprise',
    icon: '/logos/news-icon.svg',
    lucideIcon: 'lucide:building-2'
  },
  {
    path: '/careers',
    labelKey: 'nav.careers',
    icon: '/logos/careers-icon.svg',
    lucideIcon: 'lucide:users'
  }
] as const

export type NavItem = typeof navItems[number]

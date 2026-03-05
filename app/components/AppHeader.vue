<template>
  <header class="app-header">
    <div class="header-container">
      <NuxtLink
        to="/"
        class="logo-link"
      >
        <img
          src="/logos/logo_atq_home.svg"
          alt="ATQ Home"
          class="header-logo"
        >
      </NuxtLink>

      <nav class="desktop-nav">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ 'nav-link--active': isActiveNavItem(item.path) }"
          @click="handleNavLinkClick(item.path, $event)"
        >
          {{ $t(item.labelKey) }}
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <LanguageSwitch class="language-switch-in-header" />

        <button
          class="lg:hidden p-2 focus:outline-none z-50 mobile-menu-toggle"
          @click="toggleMobileMenu"
        >
          <svg
            v-if="!isMobileMenuOpen"
            class="w-6 h-6 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <svg
            v-else
            class="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <transition name="fade">
      <div
        v-if="isMobileMenuOpen"
        class="fixed inset-0 bg-gray-400 bg-opacity-50 opacity-60 z-40 lg:hidden"
        @click="toggleMobileMenu"
      />
    </transition>

    <!-- Mobile Menu Panel -->
    <transition name="slide-right">
      <div
        v-if="isMobileMenuOpen"
        class="mobile-menu-panel bg-black opacity-80 lg:hidden"
      >
        <nav class="mobile-menu-nav">
          <NuxtLink
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            :class="getMobileNavLinkClass(item.path)"
            @click="handleMobileNavLinkClick(item.path, $event)"
          >
            <Icon
              :name="item.lucideIcon"
              class="mobile-menu-icon"
            />
            {{ $t(item.labelKey) }}
          </NuxtLink>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup>
import LanguageSwitch from '~/components/common/buttons/LanguageSwitch.vue'
import { navItems } from '~/data/navigation'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Helper function to check if the path matches the nav item
const isActiveNavItem = (navPath) => {
  const currentPath = route.path

  // Exact match for home page
  if (navPath === '/') {
    return currentPath === '/'
  }

  // Special handling for /enterprise - match exact and sub-paths
  if (navPath === '/enterprise') {
    return currentPath === '/enterprise'
      || currentPath.startsWith('/enterprise/')
  }

  // For other nav items, check exact match or starts with + "/"
  return currentPath === navPath || currentPath.startsWith(navPath + '/')
}

const getMobileNavLinkClass = (path) => {
  return {
    'mobile-menu-item': true,
    'text-blue-200': isActiveNavItem(path),
    'font-bold': isActiveNavItem(path)
  }
}

// Function to handle click for desktop navigation links
const handleNavLinkClick = (path, event) => {
  if (route.path === path) {
    // If clicking on the current page's link, reload the page
    window.location.reload()
    event.preventDefault() // Prevent NuxtLink from navigating
  }
}

// Function to handle click for mobile navigation links
const handleMobileNavLinkClick = (path, event) => {
  if (route.path === path) {
    // If clicking on the current page's link, reload the page
    window.location.reload()
    event.preventDefault() // Prevent NuxtLink from navigating
  }
  closeMobileMenu() // Always close the mobile menu after clicking a link
}
</script>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  width: 100%;
  height: var(--header-height, 80px);
  background: #FFFFFF;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.header-container {
  width: 100%;
  max-width: 1440px;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 140px;
  /* Using justify-between to push logo and nav/actions apart if needed,
     but adding gap as per Figma */
  gap: 198px;
}

.logo-link {
  display: flex;
  align-items: center;
  flex: none;
}

.header-logo {
  width: 196px;
  height: 56px;
  object-fit: contain;
}

.desktop-nav {
  display: none;
}

@media (min-width: 1024px) {
  .desktop-nav {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 0;
    gap: 38px;
    height: 20px;
    flex: none;
  }
}

.nav-link {
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  line-height: 20px;
  text-align: center;
  color: #000000;
  text-decoration: none;
  position: relative;
  transition: all 0.3s ease;
}

.nav-link:hover, .nav-link--active {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Underline on hover and active */
.nav-link::after {
  content: "";
  position: absolute;
  width: 0;
  height: 2px;
  left: 50%;
  bottom: -4px;
  background: var(--gradient-underline);
  border-radius: 0px;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after, .nav-link--active::after {
  width: 100%;
}

.header-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 1rem;
}

@media (max-width: 1024px) {
  .header-actions {
    gap: 1.5rem;
  }
}

/* Transitions and Mobile Styles */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-right-enter-active, .slide-right-leave-active {
  transition: transform 0.3s ease-out;
}
.slide-right-enter-from, .slide-right-leave-to {
  transform: translateX(100%);
}

@media (max-width: 1024px) {
  .header-container {
    padding: 0 24px;
    gap: 0;
    justify-content: space-between;
  }

  .header-logo {
    width: 140px;
    height: 40px;
  }

  .mobile-menu-panel {
    box-sizing: border-box;
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    max-width: 375px;
    height: 100vh;
    z-index: 45;
    padding: 80px 20px 20px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .mobile-menu-nav {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 20px 0;
    gap: 24px;
    width: 100%;
  }

  .mobile-menu-item {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 16px;
    color: white;
    text-decoration: none;
    width: 100%;
    padding: 8px 0;
    justify-content: flex-start;
    font-weight: 500;
    font-size: 20px;
    line-height: 148%;
    transition: all 0.2s ease;
  }

  .mobile-menu-icon {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
  }

  /* Active state mobile */
  .mobile-menu-item.text-blue-200 {
    color: #339ff8;
    font-weight: 700;
  }
}
</style>

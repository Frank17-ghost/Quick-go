import { useEffect } from 'react'
import './App.css'
import { initializeLegacyPage } from './legacy.js'
import { SiteHeader, PromoBanner } from './components/SiteHeader.jsx'
import { FeaturedProducts, Hero, MarketingSections } from './components/LandingSections.jsx'
import { Marketplace } from './components/Marketplace.jsx'
import { ProductDialogs } from './components/ProductDialogs.jsx'
import { SiteFooter } from './components/SiteFooter.jsx'
import { LoginPage } from './components/LoginPage.jsx'

export default function App() {
  const isLoginPage = window.location.pathname === '/login'
  useEffect(() => {
    if (!isLoginPage) initializeLegacyPage()
  }, [isLoginPage])

  if (isLoginPage) return <LoginPage />

  return (
    <>
      <SiteHeader />
      <PromoBanner />
      <main className="wrap mx-auto w-full max-w-[1080px] px-4 sm:px-5" id="top">
        <FeaturedProducts />
        <Hero />
        <Marketplace />
        <ProductDialogs />
        <MarketingSections />
      </main>
      <SiteFooter />
    </>
  )
}

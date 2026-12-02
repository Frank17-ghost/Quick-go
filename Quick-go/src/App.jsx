import { useEffect } from 'react'
import './App.css'
import { initializeLegacyPage } from './legacy.js'
import { SiteHeader, PromoBanner } from './components/SiteHeader.jsx'
import { FeaturedProducts, Hero, MarketingSections } from './components/LandingSections.jsx'
import { Marketplace } from './components/Marketplace.jsx'
import { ProductDialogs } from './components/ProductDialogs.jsx'
import { SiteFooter } from './components/SiteFooter.jsx'
import { LoginPage } from './components/LoginPage.jsx'
import { TrackingPage } from './components/TrackingPage.jsx'

export default function App() {
  const isLoginPage = window.location.pathname === '/login'
  const isCartPage = window.location.pathname === '/cart'
  const isTrackingPage = window.location.pathname === '/tracking'
  useEffect(() => {
    if (!isLoginPage && !isTrackingPage) return initializeLegacyPage()
  }, [isLoginPage, isTrackingPage])

  if (isLoginPage) return <LoginPage />
  if (isTrackingPage) return <TrackingPage />

  if (isCartPage) {
    return (
      <>
        <SiteHeader cartPage />
        <main className="cart-route-main" id="top">
          <div className="wrap mx-auto w-full max-w-[1080px] px-4 sm:px-5">
            <ProductDialogs cartPage />
          </div>
          <div className="cart-page-support" aria-hidden="true">
            <FeaturedProducts />
            <Hero />
            <Marketplace />
            <MarketingSections />
            <input id="subm" type="email" />
            <button id="subb" type="button" />
            <small id="subt" />
          </div>
        </main>
      </>
    )
  }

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

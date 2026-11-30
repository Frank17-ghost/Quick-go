import { useEffect } from 'react'
import './App.css'
import { initializeLegacyPage } from './legacy.js'
import { SiteHeader, PromoBanner } from './components/SiteHeader.jsx'
import { FeaturedProducts, Hero, MarketingSections } from './components/LandingSections.jsx'
import { Marketplace } from './components/Marketplace.jsx'
import { ProductDialogs } from './components/ProductDialogs.jsx'
import { SiteFooter } from './components/SiteFooter.jsx'

export default function App() {
  useEffect(() => initializeLegacyPage(), [])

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

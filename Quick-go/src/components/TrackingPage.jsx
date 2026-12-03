import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import useSWR from 'swr'
import { auth, getOrder } from '../orders.js'
import { DemoTrackingMap } from './DemoTrackingMap.jsx'
import './TrackingPage.css'

function TrackingMap() {
  return (
    <section className="tracking-map-card" aria-labelledby="map-title">
      <div className="tracking-card-heading">
        <div><span className="tracking-kicker">EXPLORE A ROUTE</span><h2 id="map-title">Delivery map</h2></div>
        <span className="tracking-map-label">ROUTE PLANNER</span>
      </div>
      <div className="tracking-map"><DemoTrackingMap /></div>
      <div className="tracking-map-caption"><span className="tracking-caption-dot" />Routes use real roads, but are not connected to your order or a live courier.</div>
    </section>
  )
}

export function TrackingPage() {
  const initialNumber = (new URLSearchParams(window.location.search).get('order') || '').trim().slice(0, 80)
  const [input, setInput] = useState(initialNumber)
  const [number, setNumber] = useState(initialNumber)
  const [user, setUser] = useState(undefined)
  const showExample = number.toUpperCase() === 'QG-DEMO'
  const { data: order, error, isLoading } = useSWR(user && number && !showExample ? ['order', user.uid, number] : null, ([, uid, id]) => getOrder(uid, id))

  useEffect(() => {
    document.title = 'Track your order · Quick Go'
    return onAuthStateChanged(auth, setUser)
  }, [])

  function handleSearch(event) {
    event.preventDefault()
    const nextNumber = input.trim()
    setNumber(nextNumber)
    window.history.replaceState(null, '', `/tracking?order=${encodeURIComponent(nextNumber)}`)
  }

  const destination = `/tracking${number && !showExample ? `?order=${encodeURIComponent(number)}` : ''}`
  return (
    <div className="tracking-shell">
      <header className="tracking-header">
        <a href="/" aria-label="Quick Go home"><img src="/assets/logo.webp" alt="Quick Go" /></a>
        <a className="tracking-back" href="/">← <span>Back to shopping</span></a>
      </header>
      <main className="tracking-main">
        <div className="tracking-intro">
          <div><span className="tracking-kicker">QUICK GO / ORDER TRACKING</span><h1>Every order has a journey.</h1><p>Find your order using the number from your confirmation.</p></div>
          <div className="tracking-intro-mark" aria-hidden="true">↗</div>
        </div>
        <div className="tracking-layout">
          <div className="tracking-details">
            <section className="tracking-card">
              <span className="tracking-kicker">LET’S FIND YOUR ORDER</span>
              <h2>Track an order</h2>
              <p>Enter the order number from your confirmation.</p>
              <form onSubmit={handleSearch} className="tracking-search">
                <label htmlFor="tracking-number">Tracking number</label>
                <div><input id="tracking-number" name="order" value={input} onChange={(event) => setInput(event.target.value)} placeholder="e.g. QG-..." maxLength="80" required /><button type="submit">Track order <span aria-hidden="true">→</span></button></div>
              </form>
              {!showExample && user === undefined && <p className="tracking-notice" role="status">Checking your account…</p>}
              {!showExample && user === null && <p className="tracking-notice">Orders are private to the account that placed them. <a href={`/login?next=${encodeURIComponent(destination)}`}>Log in to view your orders</a>.</p>}
              {!showExample && user && isLoading && <p className="tracking-notice" role="status">Looking up your order…</p>}
              {!showExample && user && error && <p className="tracking-notice" role="alert">Couldn&apos;t load this order. Check your connection and try again.</p>}
              {!showExample && user && number && !isLoading && !error && !order && <p className="tracking-notice" role="status">Order not found. Check the number and make sure you are signed in to the account that placed it.</p>}
              <p className="tracking-example-link">Want to see how it works? <a href="/tracking?order=QG-DEMO">View an example delivery</a></p>
            </section>
            <section className="tracking-card tracking-status-card" aria-labelledby="status-title">
              <div className="tracking-card-heading"><div><span className="tracking-kicker">ORDER STATUS</span><h2 id="status-title">{order ? order.id : showExample ? 'Example delivery' : 'The journey so far'}</h2></div><span className="tracking-status-pill">{order ? 'Received' : showExample ? 'Demo · On the way' : 'Awaiting order'}</span></div>
              <div className="tracking-timeline">
                <div className={`tracking-step ${order ? 'is-current' : ''}`}><span className="tracking-step-dot" /><div><strong>Order received</strong><p>{order ? `Placed ${order.ts?.toDate ? order.ts.toDate().toLocaleDateString() : 'recently'} · $${Number(order.total).toFixed(2)}` : showExample ? 'Example order confirmed.' : 'Your order confirmation will appear here.'}</p></div></div>
                <div className={`tracking-step ${showExample ? 'is-current' : ''}`}><span className="tracking-step-dot" /><div><strong>On the way</strong><p>{showExample ? 'Use the map to explore a real driving route.' : 'Courier updates are not connected yet.'}</p></div></div>
                <div className="tracking-step"><span className="tracking-step-dot" /><div><strong>Delivered</strong><p>Delivery confirmation will appear here.</p></div></div>
              </div>
              {order ? <div className="tracking-demo-note">This demo order is saved to your account. No payment is taken and sellers are not notified.</div> : showExample && <div className="tracking-demo-note">This is an example delivery, not a real order. Live courier tracking is not connected.</div>}
            </section>
          </div>
          <TrackingMap />
        </div>
        <div className="tracking-help"><div><strong>Need a little help?</strong><p>Check the order number in your confirmation and try again.</p></div><a href="/">Continue shopping <span aria-hidden="true">↗</span></a></div>
      </main>
      <footer className="tracking-footer"><span>© {new Date().getFullYear()} Quick Go</span><span>Made for the journey.</span></footer>
    </div>
  )
}

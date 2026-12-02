import { DemoTrackingMap } from './DemoTrackingMap.jsx'
import './TrackingPage.css'

function findDemoOrder(number) {
  if (!number) return null
  try {
    const orders = JSON.parse(window.localStorage.getItem('qg_orders') || '[]')
    return Array.isArray(orders) ? orders.find((order) => String(order.id).toUpperCase() === number.toUpperCase()) : null
  } catch {
    return null
  }
}

function TrackingMap({ order }) {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  const address = [order?.ship?.ad, order?.ship?.ci].filter(Boolean).join(', ')
  const mapUrl = key && address ? `https://www.google.com/maps/embed/v1/place?${new URLSearchParams({ key, q: address })}` : null

  return (
    <section className="tracking-map-card" aria-labelledby="map-title">
      <div className="tracking-card-heading">
        <div><span className="tracking-kicker">YOUR DELIVERY</span><h2 id="map-title">Delivery map</h2></div>
        <span className="tracking-map-label">{mapUrl ? 'GOOGLE MAPS' : 'DEMO MAP'}</span>
      </div>
      <div className="tracking-map">
        {mapUrl ? (
          <iframe title="Delivery address on Google Maps" src={mapUrl} referrerPolicy="strict-origin-when-cross-origin" loading="lazy" allowFullScreen />
        ) : <DemoTrackingMap />}
      </div>
      <div className="tracking-map-caption"><span className="tracking-caption-dot" />{mapUrl ? 'Showing your delivery address, not a live courier location.' : 'Example only: the route and courier do not show your actual delivery.'}</div>
    </section>
  )
}

export function TrackingPage() {
  const number = (new URLSearchParams(window.location.search).get('order') || '').trim().slice(0, 80)
  const order = findDemoOrder(number)
  const showExample = !order && (!number || number.toUpperCase() === 'QG-DEMO')

  return (
    <div className="tracking-shell">
      <header className="tracking-header">
        <a href="/" aria-label="Quick Go home"><img src="/assets/logo.webp" alt="Quick Go" /></a>
        <a className="tracking-back" href="/">← <span>Back to shopping</span></a>
      </header>
      <main className="tracking-main">
        <div className="tracking-intro">
          <div><span className="tracking-kicker">QUICK GO / ORDER TRACKING</span><h1>Every order has a journey.</h1><p>Keep an eye on your order, from checkout to your doorstep.</p></div>
          <div className="tracking-intro-mark" aria-hidden="true">↗</div>
        </div>
        <div className="tracking-layout">
          <div className="tracking-details">
            <section className="tracking-card">
              <span className="tracking-kicker">LET’S FIND YOUR ORDER</span>
              <h2>Track an order</h2>
              <p>Enter the order number from your confirmation.</p>
              <form action="/tracking" method="get" className="tracking-search">
                <label htmlFor="tracking-number">Tracking number</label>
                <div><input id="tracking-number" name="order" defaultValue={number} placeholder="e.g. QG-123ABC" maxLength="80" required /><button type="submit">Track order <span aria-hidden="true">→</span></button></div>
              </form>
              {number && !order && !showExample && <p className="tracking-notice" role="status">We couldn’t find this order on this device. Demo orders are only saved in the browser where they were placed.</p>}
              <p className="tracking-example-link">Want to see how it works? <a href="/tracking?order=QG-DEMO">View an example delivery</a></p>
            </section>
            <section className="tracking-card tracking-status-card" aria-labelledby="status-title">
              <div className="tracking-card-heading"><div><span className="tracking-kicker">ORDER STATUS</span><h2 id="status-title">{order ? order.id : showExample ? 'Example delivery' : 'The journey so far'}</h2></div><span className="tracking-status-pill">{order ? 'Received' : showExample ? 'Demo · On the way' : 'Awaiting order'}</span></div>
              <div className="tracking-timeline">
                <div className={`tracking-step ${order ? 'is-current' : ''}`}><span className="tracking-step-dot" /><div><strong>Order received</strong><p>{order ? `Placed ${new Date(order.ts).toLocaleDateString()}` : showExample ? 'Example order confirmed.' : 'Your order confirmation will appear here.'}</p></div></div>
                <div className={`tracking-step ${showExample ? 'is-current' : ''}`}><span className="tracking-step-dot" /><div><strong>On the way</strong><p>{showExample ? 'Explore the sample courier route on the map.' : 'Courier updates are not connected yet.'}</p></div></div>
                <div className="tracking-step"><span className="tracking-step-dot" /><div><strong>Delivered</strong><p>Delivery confirmation will appear here.</p></div></div>
              </div>
              {order ? <div className="tracking-demo-note">This is a demo order saved on this device. No payment is taken and sellers are not notified.</div> : showExample && <div className="tracking-demo-note">This is an example delivery, not a real order. Live courier tracking is not connected.</div>}
            </section>
          </div>
          <TrackingMap order={order} />
        </div>
        <div className="tracking-help"><div><strong>Need a little help?</strong><p>Check the order number in your confirmation and try again.</p></div><a href="/">Continue shopping <span aria-hidden="true">↗</span></a></div>
      </main>
      <footer className="tracking-footer"><span>© {new Date().getFullYear()} Quick Go</span><span>Made for the journey.</span></footer>
    </div>
  )
}

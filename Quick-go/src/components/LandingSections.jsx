const steps = [
  ['1', 'Choose', 'Browse products from any company, or post your own.'],
  ['2', 'Confirm', 'See the price upfront and pay securely.'],
  ['3', 'Track', 'Follow your courier live until the door.'],
]

const plans = [
  ['Standard', 'From $1.99 · delivered in about 45 minutes'],
  ['Express', 'From $3.99 · delivered in about 20 minutes'],
  ['Quick Go Plus', '$7.99/month · free delivery on every order'],
]

export function FeaturedProducts() {
  return (
    <section className="show" aria-label="Featured products">
      <ul className="cats" />
      <div className="items" aria-hidden="true" />
      <button className="nav prev" type="button" aria-label="Previous product">‹</button>
      <button className="nav next" type="button" aria-label="Next product">›</button>
      <div className="info">
        <h2 className="nm" />
        <p className="ds" />
        <a className="btn" href="#market">Order now</a>
      </div>
    </section>
  )
}

export function Hero() {
  return (
    <section className="hero grid items-center gap-10 py-8 md:grid-cols-[1.1fr_.9fr] md:py-14">
      <div>
        <h1 className="mb-4 text-[clamp(2.125rem,6vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.06em]">
          Every business. <em className="not-italic text-[#ff5a1f]">One delivery network.</em>
        </h1>
        <p className="lead mb-6 max-w-[30rem] text-lg text-[#6b625b]">
          Shop products from local companies, or list your own and reach customers instantly — delivered by trusted local couriers.
        </p>
        <div className="track flex max-w-[460px] gap-2 rounded-full border border-[#e8e8e8] bg-white p-1.5">
          <input aria-label="Tracking number" placeholder="Enter tracking number" />
          <button className="btn" type="button">Track</button>
        </div>
        <div className="stats mt-7 flex flex-wrap gap-7 text-sm text-[#6b625b]">
          <div><b>30 min</b>avg. delivery</div>
          <div><b>Open</b>to any company</div>
          <div><b>4.8★</b>customer rating</div>
        </div>
      </div>
      <div className="hero-card rounded-[28px] border border-[#e8e8e8] bg-white p-7 text-center">
        <img className="rider mx-auto block h-auto w-full max-w-[320px]" src="/assets/rider.webp" alt="Courier delivering an order" />
        <div className="status mt-5 rounded-[18px] border border-[#e8e8e8] bg-white p-4 text-left">
          <strong>Order #48213</strong> is on its way
          <div className="bar my-2.5 h-2 overflow-hidden rounded-full bg-[#e8e8e8]"><i /></div>
          <small className="text-[#6b625b]">Arriving in 8 minutes</small>
        </div>
      </div>
    </section>
  )
}

export function MarketingSections() {
  return (
    <>
      <section id="how" className="steps">
        <h2>How it works</h2>
        <p className="sub">Three simple steps.</p>
        <div className="grid">
          {steps.map(([number, title, description]) => (
            <div className="tile" key={number}>
              <span className="n">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="pricing">
        <h2>Simple, honest pricing</h2>
        <p className="sub">No hidden fees.</p>
        <div className="grid">
          {plans.map(([title, description]) => (
            <div className="tile" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="cta" id="get">
        <h2>Run a business? Put your products in front of customers.</h2>
        <button className="btn" type="button" data-sell>Sell on Quick Go</button>
      </div>
    </>
  )
}

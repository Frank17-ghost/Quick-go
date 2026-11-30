export function Marketplace() {
  return (
    <>
      <section id="offers" hidden>
        <h2>Special offers</h2>
        <p className="sub">Limited-time deals from our sellers.</p>
        <div className="grid" />
      </section>
      <section id="arrivals" hidden>
        <h2>Latest arrivals</h2>
        <p className="sub">Freshly listed products.</p>
        <div className="grid" />
      </section>
      <section id="market">
        <h2>Marketplace</h2>
        <p className="sub">Products posted by companies on Quick Go. Anyone can list.</p>
        <div className="mk-tools">
          <input id="q" type="search" placeholder="Search products or companies" aria-label="Search" />
          <select id="catf" aria-label="Category" />
          <select id="sortf" aria-label="Sort">
            <option value="new">Newest</option>
            <option value="plh">Price: low to high</option>
            <option value="phl">Price: high to low</option>
          </select>
          <button className="btn" type="button" data-sell>+ Post a product</button>
        </div>
        <div className="grid" id="mk" />
        <p className="note" id="mknote" />
      </section>
    </>
  )
}

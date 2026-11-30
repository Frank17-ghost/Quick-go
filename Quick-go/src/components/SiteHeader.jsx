export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-10 border-b border-[#e8e8e8] bg-white">
      <div className="header-wrap wrap mx-auto w-full max-w-[1240px] px-4 sm:px-5">
        <nav className="site-nav flex h-16 items-center justify-between gap-3">
          <a className="logo block shrink-0" href="#top" aria-label="Quick Go">
            <img className="block h-11 w-auto max-w-[42vw] object-contain" src="/assets/logo.webp" alt="" />
          </a>
          <div className="links flex items-center gap-5 whitespace-nowrap text-[15px] text-[#6b625b]">
            <a href="#market">Marketplace</a>
            <div className="dd relative">
              <button className="lnk2" id="catbtn" type="button" aria-expanded="false">
                Categories ▾
              </button>
              <div className="menu" id="catmenu" hidden />
            </div>
            <a href="#offers">Offers</a>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="hacts flex shrink-0 items-center gap-2">
            <div className="sw relative">
              <input
                className="hq"
                id="hq"
                type="search"
                placeholder="Search products"
                aria-label="Search products"
                autoComplete="off"
              />
              <div className="sug" id="sug" hidden />
            </div>
            <button className="btn ghost sm" id="cartbtn" type="button">
              Cart <b id="cc">0</b>
            </button>
            <span className="who" id="who" hidden />
            <div className="grp" id="out">
              <button className="btn ghost sm" id="authbtn" type="button">Log in</button>
              <button className="btn sm" id="signup" type="button">Sign up</button>
            </div>
            <div className="dd relative" id="inn" hidden>
              <button className="av" id="avb" type="button" aria-haspopup="true" aria-expanded="false">
                <span className="ini" id="ini" />
                <span className="an" id="an" /> ▾
              </button>
              <div className="menu" id="amenu" hidden />
            </div>
            <button className="btn sm" id="sellbtn" type="button" data-sell>Sell</button>
            <button className="burger" id="burger" type="button" aria-label="Menu" aria-expanded="false">☰</button>
          </div>
        </nav>
      </div>
      <div className="mpanel" id="mpanel" hidden>
        <input className="qin" id="mq" type="search" placeholder="Search products" aria-label="Search products" />
        <a href="#market">Marketplace</a>
        <a href="#offers">Offers</a>
        <a href="#arrivals">New arrivals</a>
        <a href="#how">How it works</a>
        <a href="#pricing">Pricing</a>
        <div className="grp" id="mout">
          <button className="btn ghost" id="mlogin" type="button">Log in</button>
          <button className="btn" id="msign" type="button">Sign up</button>
        </div>
        <div id="min" hidden>
          <button className="lnk" id="mdash" type="button">My dashboard</button>
          <button className="lnk" id="mlogout" type="button">Log out</button>
        </div>
        <button className="btn" type="button" data-sell>Sell on Quick Go</button>
      </div>
      <div className="catbar wrap mx-auto w-full max-w-[1240px] px-4 sm:px-5" id="catbar" />
    </header>
  )
}

export function PromoBanner() {
  return (
    <div className="promo bg-[#ff5a1f] px-3 py-2 text-center text-sm font-semibold text-white">
      Free delivery on your order with code QUICKGO
    </div>
  )
}

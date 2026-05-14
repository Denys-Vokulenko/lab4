import clsx from "clsx"

export default function Header() {
  return (
    <header className={clsx("header", "container")}>
        <h1>
            <img src="/svg/logo.svg" alt="polar express logo" />
        </h1>
        <nav className="nav">
            <menu className={clsx("menu", "menu__links")}>
                <li><a className="navigation_link" href="#">Tracking</a></li>
                <li><a className="navigation_link" href="./shipping.html">Shipping</a></li>
                <li><a className="navigation_link" href="#">Services</a></li>
            </menu>

            <menu className={clsx("menu", "menu__icons")}>
                <li><img src="/svg/glass.svg" alt="glass" /></li>
                <li><img src="/svg/usa_flag.svg" alt="usa flag" /></li>
                <li><img src="/svg/figure.svg" alt="figure" /></li>
            </menu>
        </nav>
    </header>
  )
}

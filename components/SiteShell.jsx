import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";

const nav = [
  ["About", "/about"], ["Products", "/products"], ["Services", "/services"],
  ["Industries", "/industries"], ["Locations", "/locations"], ["Contact", "/contact"]
];
export function Header() {
  return <header className="site-header">
    <div className="topline"><div className="container topline-inner"><span>ENGINE • POWER GENERATION • PARTS • SERVICE</span><a href="tel:09657657000"><Phone size={14}/> +91 96576 57000</a></div></div>
    <div className="container nav-wrap">
      <Link href="/" className="brand"><Image src="/logo.png" alt="Trinity Group logo" width={70} height={70}/><span><strong>TRINITY</strong><small>MAHALSA DURGA SALES & SERVICES</small></span></Link>
      <nav className="desktop-nav">{nav.map(([n,u])=><Link key={u} href={u}>{n}</Link>)}</nav>
      <Link className="nav-cta" href="/contact">Enquire now <ArrowRight size={16}/></Link>
    </div>
  </header>
}
export function Footer() {
  return <footer className="footer"><div className="container footer-top"><Link href="/" className="brand footer-brand"><Image src="/logo.png" alt="Trinity Group" width={60} height={60}/><span><strong>TRINITY</strong><small>MAHALSA DURGA SALES & SERVICES</small></span></Link><p>Authorised Cummins dealer<br/>Engine • Power generation • Parts • Service</p><Link href="/contact" className="back-top">CONTACT OUR TEAM →</Link></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Trinity Mahalsa Durga Sales & Services.</span><span>Website preview — management approval required before publication.</span></div></footer>
}
export function Shell({children}) { return <><Header/>{children}<Footer/></> }
export function PageHero({eyebrow,title,desc,image}) {
 return <section className="page-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(9,22,37,.94),rgba(9,22,37,.55)),url(${image})`}}><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div></section>
}

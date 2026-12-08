import Image from "next/image";
import Link from "next/link";
import {Shell} from "../components/SiteShell";
import {
  ArrowRight, Phone, MapPin, Clock3, Settings, Zap, Wrench,
  Truck, Factory, TrainFront, Flame, Sprout, Menu, ShieldCheck,
  Package, Headphones, ChevronRight
} from "lucide-react";

const engineProducts = [
  "4B 3.9", "6B 5.9", "6C 8.3", "K19", "K38", "K50",
  "N14 Mechanical", "NH/NT 855", "QSB 5.9", "44 CM550",
  "QSC 8.3 CM554", "QSK23 CM500", "QSK60 CM500", "V28"
];

const powerProducts = [
  "GTEC", "PC1.X (1302)", "PC3.X 3300", "PCC 1301", "PCC 2100",
  "PCC 3100", "PCC 3200/3201", "S-Series", "X-Series"
];

const additionalProducts = [
  { title: "Diesel Generator Sets (DG Sets)", desc: "Power generation packages and related enquiries", tag: "Power generation" },
  { title: "Fleetguard Filtration", desc: "Filtration products and replacement filter enquiries", tag: "Filtration" },
  { title: "Valvoline Cummins Lubricants", desc: "Industrial oils and engine lubricants", tag: "Lubricants" },
  { title: "Industrial & Generator Batteries", desc: "Battery solutions for engine and generator applications", tag: "Electrical" },
  { title: "Coil Coolers & Remote Radiators", desc: "Cooling system products and related support", tag: "Cooling" },
  { title: "Engine & Alternator Spares", desc: "Genuine parts enquiries for supported products", tag: "Parts" },
  { title: "Diesel Exhaust Fluid (DEF)", desc: "Product enquiries and availability confirmation", tag: "Consumables" },
  { title: "Rental Generating Sets", desc: "Enquiries for generator rental requirements", tag: "Rental" },
];

const industries = [
  { name: "Commercial & Industrial", icon: Factory, detail: "Power and engine applications for commercial and industrial operations." },
  { name: "Construction", icon: Truck, detail: "Engine and power solutions for construction equipment and sites." },
  { name: "Automotive", icon: Settings, detail: "Engine-related products, parts and service enquiries." },
  { name: "Railroad", icon: TrainFront, detail: "Support enquiries for railway engine applications." },
  { name: "Fire Pump", icon: Flame, detail: "Engine applications for fire-pump systems." },
  { name: "Agriculture", icon: Sprout, detail: "Engine and power applications for agricultural operations." },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline-inner">
          <span>Industrial engine • Power generation • Parts • Service</span>
          <a href="tel:09657657000"><Phone size={14} /> +91 96576 57000</a>
        </div>
      </div>
      <div className="container nav-wrap">
        <a href="#home" className="brand" aria-label="Trinity home">
          <Image src="/logo.png" alt="Trinity Group Since 1977" width={76} height={76} priority />
          <span><strong>TRINITY</strong><small>MAHALSA DURGA SALES & SERVICES</small></span>
        </a>
        <nav className="desktop-nav">
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#more-products">More products</a>
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#locations">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">Enquire now <ArrowRight size={16} /></a>
      </div>
    </header>
  );
}

function ProductCard({ title, type }) {
  return (
    <div className="product-card">
      <div className="product-icon">{type === "engine" ? <Settings size={22} /> : <Zap size={22} />}</div>
      <div><h3>{title}</h3><span>{type === "engine" ? "Engine product" : "Power generation product"}</span></div>
      <a href="#contact" aria-label={`Enquire about ${title}`}><ChevronRight size={19} /></a>
    </div>
  );
}

function AdditionalProductCard({ item }) {
  return (
    <div className="additional-product-card">
      <span>{item.tag}</span>
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
      <a href="#contact">Enquire <ArrowRight size={14} /></a>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Shell>
      <main>
        <section className="hero" id="home">
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="hero-kicker"><span /> TRINITY MAHALSA DURGA SALES & SERVICES</div>
              <h1>Powering the work<br /><em>that moves India.</em></h1>
              <p>Engine products, power generation, genuine spare parts and service support for demanding applications.</p>
              <div className="hero-actions">
                <Link className="button button-red" href="/products">Explore products <ArrowRight size={17} /></Link>
                <Link className="button button-outline" href="/contact">Talk to our team</Link>
              </div>
              <div className="hero-proof"><ShieldCheck size={17} /> Cummins dealership business profile — details subject to management approval</div>
            </div>
            <div className="hero-side-note"><span>01 / 04</span><i /> ENGINE & POWER SOLUTIONS</div>
          </div>
        </section>

        <div className="demo-note">
          <div className="container"><strong>MANAGEMENT PREVIEW</strong><span>This is a private website concept. Company claims, dealership wording and branch information must be approved before publication.</span></div>
        </div>

        <section className="intro section-pad" id="about">
          <div className="container intro-grid">
            <div>
              <span className="eyebrow">ABOUT THE BUSINESS</span>
              <h2>Reliable support for<br /><em>powerful performance.</em></h2>
            </div>
            <div className="intro-text">
              <p>Trinity Mahalsa Durga Sales & Services serves customers across engine, power generation and industrial application segments. The business supports product enquiries, genuine spare parts and service requirements.</p>
              <p className="muted">The company profile, history, dealership credentials and service coverage will be finalised with approved management information.</p>
              <a className="text-link" href="#services">Discover our capabilities <ArrowRight size={16} /></a>
            </div>
          </div>
          <div className="container stats-row">
            <div><strong>Engine</strong><span>Product enquiries</span></div>
            <div><strong>Power</strong><span>Generation products</span></div>
            <div><strong>Products</strong><span>Lubricants, filters, batteries & cooling</span></div>
            <div><strong>Service</strong><span>Repair & maintenance support</span></div>
          </div>
        </section>

        <section className="products-section section-pad" id="products">
          <div className="container">
            <SectionHeading eyebrow="PRODUCT PORTFOLIO" title="Engineered for demanding applications." description="Explore the engine and power generation product families shared for this website prototype. Contact the team to confirm model availability and specifications." />
            <div className="product-layout">
              <div className="product-group">
                <div className="group-title"><div className="group-symbol"><Settings /></div><div><span>01 / ENGINE PRODUCTS</span><h3>Engine products</h3></div><b>14</b></div>
                <div className="product-grid">{engineProducts.map((p) => <ProductCard key={p} title={p} type="engine" />)}</div>
              </div>
              <div className="product-group power-group">
                <div className="group-title"><div className="group-symbol"><Zap /></div><div><span>02 / POWER GENERATION</span><h3>Power generation products</h3></div><b>09</b></div>
                <div className="product-grid">{powerProducts.map((p) => <ProductCard key={p} title={p} type="power" />)}</div>
              </div>
            </div>
            <p className="catalogue-note">Model names are reproduced from the information supplied. Exact nomenclature, product count, availability and specifications require verification before publication.</p>
          </div>
        </section>

        <section className="additional-products section-pad" id="more-products">
          <div className="container">
            <SectionHeading eyebrow="MORE PRODUCTS & SOLUTIONS" title="Beyond engines and controls." description="The wider product range includes lubricants, filtration, generator sets, batteries, cooling products, parts and rental power. Confirm current brands, stock and supply scope with the team." />
            <div className="additional-products-grid">
              {additionalProducts.map((item) => <AdditionalProductCard key={item.title} item={item} />)}
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container services-grid">
            <div className="services-intro">
              <span className="eyebrow">SALES & AFTER-SALES SUPPORT</span>
              <h2>Support through<br /><em>every stage.</em></h2>
              <p>From product and parts enquiries to repair and maintenance requirements, connect with the team for the right support channel.</p>
              <a className="button button-red" href="#contact">Request assistance <ArrowRight size={17} /></a>
            </div>
            <div className="service-list">
              <div><span>01</span><Package /><section><h3>Genuine spare parts</h3><p>Parts sales and enquiries for supported engine and power generation products.</p></section></div>
              <div><span>02</span><Wrench /><section><h3>Engine & component rebuilds</h3><p>Full-service capability as described in the supplied business information.</p></section></div>
              <div><span>03</span><Zap /><section><h3>Generator sales & servicing</h3><p>Enquiries relating to power generation products and service requirements.</p></section></div>
              <div><span>04</span><Headphones /><section><h3>Warranty & maintenance support</h3><p>Warranty repairs subject to applicable pre-authorisation requirements, alongside repair and maintenance services.</p></section></div>
            </div>
          </div>
        </section>

        <section className="industries-section section-pad" id="industries">
          <div className="container">
            <SectionHeading eyebrow="APPLICATIONS" title="Supporting a range of industries." description="Engine and power generation applications across the sectors identified in the supplied company information." />
            <div className="industry-grid">
              {industries.map(({ name, icon: Icon, detail }, i) => (
                <div className="industry-card" key={name}><span>0{i + 1}</span><Icon size={28} /><h3>{name}</h3><p>{detail}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="locations-section section-pad" id="locations">
          <div className="container locations-grid">
            <div><span className="eyebrow">VISIT OR CONTACT US</span><h2>Let's keep your<br /><em>operations moving.</em></h2><p>Connect with Trinity Mahalsa Durga Sales & Services for product, parts and service enquiries.</p></div>
            <div className="address-card">
              <div className="address-row"><MapPin /><div><span>OFFICE ADDRESS</span><p>C-221, Mahavir Chowk, Plot No. C-220,<br />Waluj, Pandharpur, Maharashtra 431136, India</p></div></div>
              <div className="address-row"><Phone /><div><span>PHONE</span><p><a href="tel:09657657000">096576 57000</a></p></div></div>
              <div className="address-row"><Clock3 /><div><span>BUSINESS HOURS</span><p>Monday – Saturday: 9:00 AM – 6:00 PM<br />Sunday: Closed</p></div></div>
              <a className="text-link" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=C-221%2C+Mahavir+Chowk%2C+Waluj%2C+Pandharpur%2C+Maharashtra+431136">View location <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div><span className="eyebrow">START A CONVERSATION</span><h2>Need a product, part<br />or service enquiry?</h2><p>Call the team to discuss your requirement.</p></div>
            <a className="button button-white" href="tel:09657657000"><Phone size={17} /> Call 096576 57000</a>
          </div>
        </section>
      </main>
      </Shell>
    </>
  );
}

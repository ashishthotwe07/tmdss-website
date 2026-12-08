import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {Shell,PageHero} from "../../components/SiteShell";
import {categories} from "../../components/catalog";
export const metadata={title:"Products | Trinity Mahalsa Durga Sales & Services"};
export default function Products(){return <Shell><PageHero eyebrow="PRODUCT PORTFOLIO" title="Products for power and performance." desc="Explore engine products, power generation systems, filtration, lubricants, parts and supporting equipment." image="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1800&q=85"/><section className="content-section"><div className="container content-grid">{categories.map(c=><article className="info-card" key={c.slug}><img src={c.image} alt={c.title}/><div className="info-card-body"><h2>{c.title}</h2><p>{c.desc}</p><Link href={"/products/"+c.slug}>Explore category <ArrowRight size={14}/></Link></div></article>)}</div></section></Shell>}

import {notFound} from "next/navigation";
import {ArrowRight,Phone} from "lucide-react";
import {Shell,PageHero} from "../../../components/SiteShell";
import {categories} from "../../../components/catalog";
export function generateStaticParams(){return categories.map(c=>({slug:c.slug}))}
export default async function ProductPage({params}){const {slug}=await params;const c=categories.find(x=>x.slug===slug);if(!c)notFound();return <Shell><PageHero eyebrow="PRODUCT CATEGORY" title={c.title} desc={c.desc} image={c.image}/><section className="content-section"><div className="container"><h2 className="section-heading">Products & enquiry areas</h2><div className="item-grid">{c.items.map(x=><div className="item-pill" key={x}>{x}</div>)}</div><div className="notice">Product specifications, current availability, exact model nomenclature and brand authorisations should be confirmed with Trinity before publication or purchase.</div><p style={{marginTop:28}}><a className="button button-red" href="/contact">Enquire about this category <ArrowRight size={16}/></a></p></div></section></Shell>}

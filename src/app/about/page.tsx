import Link from "next/link";
import {Art} from "@/components/cafe";
import {business} from "@/config/business";
import {categories,menu} from "@/data/menu";
import {MapPin,Utensils,Coffee,Heart,ArrowRight} from "lucide-react";

export const metadata={title:"About Rayachoty Cafe",description:"Discover Rayachoty Cafe in Kothapeta, Rayachoty. Explore pizzas, burgers, rolls, snacks and refreshing drinks."};

export default function Page(){
return <>
<section className="about-hero"><div className="wrap split"><div><p className="eyebrow">ROOTED IN RAYACHOTY</p><h1>Good food.<br/>Good company.<br/><em>Great cravings.</em></h1><p>From cheesy pizzas to refreshing milkshakes, discover a menu made for every mood.</p><Link className="gold" href="/menu">Discover our menu <ArrowRight size={18}/></Link></div><div className="about-collage"><Art category="pizza" alt="Pizza"/><Art category="burgers" alt="Burger"/><Art category="shakes" alt="Milkshake"/></div></div></section>
<section className="wrap section"><div className="split"><div><p className="eyebrow">GET TO KNOW US</p><h2>Welcome to Rayachoty Cafe</h2><p>Located on Madanapalli Road in Kothapeta, Rayachoty Cafe brings together popular fast-food favourites, satisfying snacks and refreshing beverages.</p><p>Whether you are craving a quick bite, a hearty combo or something sweet, explore vegetarian and non-vegetarian choices across our menu.</p><h3 className="footer-tagline">{business.tagline}</h3></div><div className="panel about-numbers"><div><strong>{menu.length}</strong><span>Menu choices</span></div><div><strong>{categories.length}</strong><span>Food categories</span></div><div><MapPin size={30}/><span>In the heart of Rayachoty</span></div></div></div></section>
<section className="wrap section"><p className="eyebrow">SOMETHING FOR EVERY CRAVING</p><h2>Explore our flavours</h2><div className="grid">{categories.filter(c=>["pizza","burgers","rolls","momos","starters","shakes"].includes(c.id)).map(c=><Link key={c.id} className="panel about-category" href={"/menu?category="+c.id}><Art category={c.id} alt={c.name}/><div className="between"><h3>{c.name}</h3><ArrowRight size={18}/></div></Link>)}</div></section>
<section className="wrap section"><p className="eyebrow">THE CAFE EXPERIENCE</p><h2>Food for everyday moments</h2><div className="grid">{[{Icon:Utensils,title:"Something for everyone",body:"Explore vegetarian and chicken dishes, snacks and satisfying combos."},{Icon:Coffee,title:"Refresh your day",body:"Choose from milkshakes and refreshing mojitos."},{Icon:Heart,title:"Share the moment",body:"Find favourites to enjoy with friends and family."}].map(({Icon,title,body})=><article className="panel about-value" key={title}><Icon size={30}/><h3>{title}</h3><p>{body}</p></article>)}</div></section>
<section className="wrap section"><div className="panel about-visit"><div><p className="eyebrow">COME SAY HELLO</p><h2>Find us in Kothapeta</h2><p>{business.address}</p></div><div className="actions"><Link className="gold" href="/contact">Contact us</Link><a className="outline" href={business.maps} target="_blank" rel="noreferrer">Find us on Google Maps</a></div></div></section>
</>;
}

"use client";

import { useMemo, useState, type FormEvent } from "react";
import { categories, type Product } from "@/lib/products";

function imageUrl(id: string, width = 640) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
}

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>;
}

function CartIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>;
}

export default function Shop({ initialProducts }: { initialProducts: Product[] }) {
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [cart, setCart] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [toast, setToast] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visibleProducts = useMemo(() => {
    const matches = initialProducts.filter((product) => {
      const matchesCategory = filter === "Todos" || product.category === filter;
      const text = `${product.name} ${product.brand} ${product.category}`.toLocaleLowerCase("es");
      return matchesCategory && text.includes(query.trim().toLocaleLowerCase("es"));
    });
    return showAll ? matches : matches.slice(0, 4);
  }, [filter, initialProducts, query, showAll]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  function selectFilter(nextFilter: string) {
    setFilter(nextFilter);
    setQuery("");
    setShowAll(true);
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilter("Todos");
    setShowAll(true);
    document.querySelector("#seleccion")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleCart(id: number) {
    const isInCart = cart.includes(id);
    setCart((current) => isInCart ? current.filter((item) => item !== id) : [...current, id]);
    notify(isInCart ? "Producto retirado del carrito" : "Añadido a tu carrito ✓");
  }

  function toggleFavorite(id: number) {
    const isFavorite = favorites.includes(id);
    setFavorites((current) => isFavorite ? current.filter((item) => item !== id) : [...current, id]);
    if (!isFavorite) notify("Guardado en tus favoritos ♥");
  }

  function handleNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
    (event.currentTarget as HTMLFormElement).reset();
  }

  return (
    <div className="app-shell min-h-screen">
      <aside className="sidebar" aria-label="Navegación principal">
        <a className="mini-logo" href="#inicio" aria-label="TiendaOnline">t<span>.</span></a>
        <nav className="side-nav">
          <a className="nav-link active" href="#inicio" aria-label="Inicio" title="Inicio"><span>⌂</span></a>
          <a className="nav-link" href="#categorias" aria-label="Explorar" title="Explorar"><SearchIcon /></a>
          <a className="nav-link" href="#seleccion" aria-label="Favoritos" title="Favoritos"><span>♡</span></a>
          <a className="nav-link" href="#carrito" aria-label="Carrito" title="Carrito"><CartIcon /></a>
        </nav>
        <button className="avatar" aria-label="Tu perfil">M</button>
      </aside>

      <main className="main-content" id="inicio">
        <header className="topbar">
          <a className="wordmark" href="#inicio">Tienda<span>Online</span><i>.</i></a>
          <div className="top-actions">
            <button className="icon-button mobile-cart" aria-label="Ver carrito" onClick={() => notify(cart.length ? `Tienes ${cart.length} ${cart.length === 1 ? "producto" : "productos"} en tu carrito` : "Tu carrito está esperando algo bonito")}><CartIcon /><span className="cart-count">{cart.length}</span></button>
            <span className="welcome">Hola, Marta <span>✦</span></span>
          </div>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="sparkle">✳</span> TU PRÓXIMO FAVORITO TE ESPERA</span>
            <h1>Las cosas buenas<br/>se <em>encuentran.</em></h1>
            <p>Una selección bonita para tus días, tus espacios<br className="desktop-only"/> y todo lo que te hace ser tú.</p>
            <form className="search" role="search" onSubmit={handleSearch}>
              <SearchIcon />
              <input type="search" placeholder="¿Qué te apetece encontrar?" aria-label="Buscar productos" value={query} onChange={(event) => setQuery(event.target.value)} />
              <button type="submit" aria-label="Buscar"><svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>
            </form>
            <div className="trending"><span>Popular ahora</span>{["cerámica", "lámpara", "bolso"].map((term) => <button key={term} onClick={() => { setQuery(term); setFilter("Todos"); setShowAll(true); document.querySelector("#seleccion")?.scrollIntoView({ behavior: "smooth" }); }}>{term === "lámpara" ? "lámparas" : term === "bolso" ? "bolsos" : term}</button>)}</div>
          </div>
          <div className="hero-art" aria-label="Selección de artículos para el hogar">
            <div className="hero-photo main-photo"><img src={imageUrl("photo-1616486338812-3dadae4b4ace", 1000)} alt="Rincón luminoso con mobiliario de diseño"/><div className="photo-caption"><span>ESPACIOS CON ALMA</span><b>Tu casa, a tu manera.</b></div></div>
            <div className="float-card float-one"><div className="float-thumb"><img src={imageUrl("photo-1578749556568-bc2c40e68b61", 240)} alt="Jarrón de cerámica artesanal"/></div><div><b>Cerámica hecha a mano</b><small>Desde 24,00 €</small></div><span className="heart">♡</span></div>
            <div className="float-card float-two"><span className="sun-icon">☼</span><div><b>Pequeños hallazgos</b><small>Grandes historias</small></div></div>
            <span className="art-orbit orbit-a"/><span className="art-orbit orbit-b"/>
          </div>
          <div className="hero-index"><span>01</span><i/><span>03</span></div>
        </section>

        <section className="category-section" id="categorias">
          <div className="section-heading"><div><span className="eyebrow">UN MUNDO DE POSIBILIDADES</span><h2>¿Por dónde empezamos?</h2></div><a href="#seleccion" className="text-link">Ver todo <span>↗</span></a></div>
          <div className="category-list">{categories.map((category) => <button className="category-card" key={category.name} onClick={() => selectFilter(category.name)}><span className="category-symbol" style={{ "--category-tint": category.color } as React.CSSProperties}>{category.icon}</span><span className="category-meta"><b>{category.name}</b><small>{category.count}</small></span><span className="category-arrow">↗</span></button>)}</div>
        </section>

        <section className="products-section" id="seleccion">
          <div className="section-heading product-heading"><div><span className="eyebrow">COSAS QUE NOS GUSTAN</span><h2>Una selección para ti <span className="tiny-star">✳</span></h2></div><div className="filter-row">{["Todos", "Hogar", "Moda", "Belleza"].map((item) => <button className={`filter-chip ${filter === item ? "selected" : ""}`} key={item} onClick={() => selectFilter(item)}>{item === "Todos" ? "Todo" : item}</button>)}</div></div>
          <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className={`product-visual ${product.tone}`}><img src={imageUrl(product.image)} alt={product.name} loading="lazy"/>{product.badge && <span className="product-badge">{product.badge}</span>}<button className={`favorite-button ${favorites.includes(product.id) ? "is-favorite" : ""}`} aria-label={favorites.includes(product.id) ? "Quitar de favoritos" : "Añadir a favoritos"} onClick={() => toggleFavorite(product.id)}>{favorites.includes(product.id) ? "♥" : "♡"}</button><button className={`quick-add ${cart.includes(product.id) ? "added" : ""}`} aria-label={cart.includes(product.id) ? "Quitar del carrito" : "Añadir al carrito"} onClick={() => toggleCart(product.id)}>{cart.includes(product.id) ? "✓" : "+"}</button></div>
            <div className="product-info"><div className="product-topline"><span>{product.brand}</span><span className="rating">★ {product.rating}</span></div><h3>{product.name}</h3><div className="product-bottom"><span>{product.price}</span><span className="product-category">{product.category}</span></div></div>
          </article>)}</div>
          {visibleProducts.length === 0 && <p className="empty-state">No encontramos nada por aquí. Prueba con otra búsqueda ✳</p>}
          <div className="more-wrap">{visibleProducts.length > 0 && visibleProducts.length < initialProducts.filter((product) => filter === "Todos" || product.category === filter).length && <button className="more-button" onClick={() => setShowAll(true)}>Descubrir más <span>↓</span></button>}</div>
        </section>

        <section className="newsletter"><div><span className="eyebrow">UNA NOTA BONITA DE VEZ EN CUANDO</span><h2>Un poco de inspiración<br/>en tu bandeja de entrada.</h2></div><form onSubmit={handleNewsletter}><label className="sr-only" htmlFor="email-input">Tu correo electrónico</label><input id="email-input" type="email" placeholder="Tu correo electrónico" required/><button type="submit">Me apunto <span>↗</span></button><small>{subscribed ? "¡Ya estás dentro! Nos vemos en tu bandeja ✳" : "Sin ruido. Solo cosas bonitas."}</small></form></section>

        <footer className="footer"><a className="wordmark" href="#inicio">Tienda<span>Online</span><i>.</i></a><span>Hecho con cariño para encontrar cosas especiales.</span><span>© 2026 TiendaOnline</span></footer>
      </main>
      <div className={`toast ${toast ? "visible" : ""}`} role="status" aria-live="polite">{toast}</div>
    </div>
  );
}

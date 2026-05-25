import { useState, useEffect, useMemo } from "react";

const BOOKS = [
  { id: 1, title: "Le Comte de Monte-Cristo", author: "Alexandre Dumas", price: 12.90, genre: "Roman historique", coverImage: "https://placehold.co/160x220/3C3489/EEEDFE?text=Monte-Cristo", pages: 1276 },
  { id: 2, title: "Madame Bovary", author: "Gustave Flaubert", price: 8.50, genre: "Roman réaliste", coverImage: "https://placehold.co/160x220/0F6E56/E1F5EE?text=Bovary", pages: 468 },
  { id: 3, title: "Les Misérables", author: "Victor Hugo", price: 14.00, genre: "Roman historique", coverImage: "https://placehold.co/160x220/993C1D/FAECE7?text=Misérables", pages: 1900 },
  { id: 4, title: "L'Assommoir", author: "Émile Zola", price: 9.99, genre: "Naturalisme", coverImage: "https://placehold.co/160x220/185FA5/E6F1FB?text=Assommoir", pages: 532 },
  { id: 5, title: "Dune", author: "Frank Herbert", price: 11.50, genre: "Science-fiction", coverImage: "https://placehold.co/160x220/854F0B/FAEEDA?text=Dune", pages: 688 },
  { id: 6, title: "Fondation", author: "Isaac Asimov", price: 9.90, genre: "Science-fiction", coverImage: "https://placehold.co/160x220/3B6D11/EAF3DE?text=Fondation", pages: 420 },
  { id: 7, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", price: 7.50, genre: "Roman", coverImage: "https://placehold.co/160x220/99356/FBEAF0?text=Petit+Prince", pages: 96 },
  { id: 8, title: "Germinal", author: "Émile Zola", price: 10.20, genre: "Naturalisme", coverImage: "https://placehold.co/160x220/444441/F1EFE8?text=Germinal", pages: 591 },
  { id: 9, title: "Voyage au bout de la nuit", author: "Louis-Ferdinand Céline", price: 12.00, genre: "Roman", coverImage: "https://placehold.co/160x220/534AB7/EEEDFE?text=Voyage", pages: 505 },
  { id: 10, title: "Bel-Ami", author: "Guy de Maupassant", price: 8.90, genre: "Roman réaliste", coverImage: "https://placehold.co/160x220/A32D2D/FCEBEB?text=Bel-Ami", pages: 374 },
];

const GENRES = ["Tous", ...Array.from(new Set(BOOKS.map((b) => b.genre)))];
const PRICE_RANGES = [
  { label: "Tous les prix", min: 0, max: Infinity },
  { label: "Moins de 9 €", min: 0, max: 9 },
  { label: "9 € – 11 €", min: 9, max: 11 },
  { label: "Plus de 11 €", min: 11, max: Infinity },
];

function StarRating({ n = 4 }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill={s <= n ? "#EF9F27" : "none"} stroke={s <= n ? "#EF9F27" : "#9CA3AF"} strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </span>
  );
}

function BookCard({ book, onAdd }) {
  const [added, setAdded] = useState(false);
  const handle = () => {
    onAdd(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200 group">
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => { e.target.src = `https://placehold.co/160x220/E5E7EB/6B7280?text=${encodeURIComponent(book.title.slice(0,10))}`; }}
        />
        <span className="absolute top-2 left-2 bg-white/90 text-gray-600 text-xs px-2 py-0.5 rounded-full border border-gray-200 backdrop-blur-sm">
          {book.genre}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div>
          <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2">{book.title}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{book.author}</p>
        </div>
        <StarRating n={Math.round(3.5 + (book.id % 3) * 0.5)} />
        <p className="text-xs text-gray-400">{book.pages} pages</p>
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
          <span className="text-lg font-bold text-gray-900">{book.price.toFixed(2)} €</span>
          <button
            onClick={handle}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${added ? "bg-green-500 text-white scale-95" : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"}`}
          >
            {added ? "✓ Ajouté" : "+ Panier"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CartItem({ item, onInc, onDec, onRemove }) {
  return (
    <div className="flex gap-3 py-3 border-b border-gray-100 last:border-0">
      <img src={item.coverImage} alt={item.title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0 bg-gray-100"
        onError={(e) => { e.target.src = "https://placehold.co/48x64/E5E7EB/9CA3AF?text=📖"; }} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 leading-snug line-clamp-1">{item.title}</p>
        <p className="text-xs text-gray-400 mb-2">{item.author}</p>
        <div className="flex items-center gap-2">
          <button onClick={onDec} className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 text-sm font-bold leading-none">−</button>
          <span className="text-sm font-semibold w-5 text-center">{item.qty}</span>
          <button onClick={onInc} className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 text-sm font-bold leading-none">+</button>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between flex-shrink-0">
        <button onClick={onRemove} className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none">×</button>
        <span className="text-sm font-bold text-gray-900">{(item.price * item.qty).toFixed(2)} €</span>
      </div>
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Tous");
  const [priceRange, setPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState("default");

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const addToCart = (book) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === book.id);
      if (found) return prev.map((i) => i.id === book.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...book, qty: 1 }];
    });
  };

  const inc = (id) => setCart((p) => p.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i));
  const dec = (id) => setCart((p) => p.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i));
  const remove = (id) => setCart((p) => p.filter((i) => i.id !== id));

  const range = PRICE_RANGES[priceRange];

  const filtered = useMemo(() => {
    let list = BOOKS.filter((b) => {
      const matchGenre = selectedGenre === "Tous" || b.genre === selectedGenre;
      const matchPrice = b.price >= range.min && b.price <= range.max;
      const matchQuery = query.trim() === "" || b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase());
      return matchGenre && matchPrice && matchQuery;
    });
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "title") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [query, selectedGenre, priceRange, sortBy]);

  useEffect(() => {
    if (cartOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-2xl">📚</span>
            <span className="font-bold text-gray-900 text-lg tracking-tight">Lirairie</span>
          </div>
          <div className="flex-1 relative max-w-lg mx-auto">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Titre, auteur…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:bg-white transition"
            />
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors flex-shrink-0"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className="hidden sm:inline">Panier</span>
            {totalItems > 0 && (
              <span className="bg-white text-indigo-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center leading-none">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 flex gap-8">

        <aside className="w-56 flex-shrink-0 hidden lg:block">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-24">
            <h2 className="font-semibold text-gray-900 mb-4 text-sm">Filtres</h2>
            
            <div className="mb-5">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Genre</p>
              <ul className="space-y-1">
                {GENRES.map((g) => (
                  <li key={g}>
                    <button
                      onClick={() => setSelectedGenre(g)}
                      className={`w-full text-left text-sm px-2 py-1.5 rounded-lg transition-colors ${selectedGenre === g ? "bg-indigo-50 text-indigo-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
                    >
                      {g}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Prix</p>
              <ul className="space-y-1">
                {PRICE_RANGES.map((r, i) => (
                  <li key={i}>
                    <button
                      onClick={() => setPriceRange(i)}
                      className={`w-full text-left text-sm px-2 py-1.5 rounded-lg transition-colors ${priceRange === i ? "bg-indigo-50 text-indigo-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
                    >
                      {r.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {(selectedGenre !== "Tous" || priceRange !== 0 || query) && (
              <button
                onClick={() => { setSelectedGenre("Tous"); setPriceRange(0); setQuery(""); }}
                className="mt-5 w-full text-xs text-red-500 hover:text-red-700 py-1.5 border border-red-200 rounded-lg transition-colors"
              >
                Réinitialiser
              </button>
            )}
          </div>
        </aside>


        <section className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{filtered.length}</span> livre{filtered.length !== 1 ? "s" : ""}
              {query && <span> pour « <em>{query}</em> »</span>}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 text-gray-700"
            >
              <option value="default">Tri par défaut</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="title">Titre A→Z</option>
            </select>
          </div>


          <div className="flex gap-2 mb-4 flex-wrap lg:hidden">
            <select onChange={(e) => setSelectedGenre(e.target.value)} value={selectedGenre}
              className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white">
              {GENRES.map((g) => <option key={g}>{g}</option>)}
            </select>
            <select onChange={(e) => setPriceRange(Number(e.target.value))} value={priceRange}
              className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white">
              {PRICE_RANGES.map((r, i) => <option key={i} value={i}>{r.label}</option>)}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-base font-medium text-gray-500">Aucun livre trouvé</p>
              <p className="text-sm mt-1">Essayez d'autres filtres ou termes de recherche</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((book) => (
                <BookCard key={book.id} book={book} onAdd={addToCart} />
              ))}
            </div>
          )}
        </section>
      </main>


      {cartOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-50 transition-opacity"
          onClick={() => setCartOpen(false)}
        />
      )}


      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">
            Mon panier
            {totalItems > 0 && <span className="ml-2 text-sm font-normal text-gray-400">({totalItems} article{totalItems > 1 ? "s" : ""})</span>}
          </h2>
          <button onClick={() => setCartOpen(false)} className="text-gray-400 hover:text-gray-700 text-2xl leading-none transition-colors">×</button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-2">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-5xl mb-3">🛒</div>
              <p className="text-sm font-medium text-gray-500">Votre panier est vide</p>
              <button onClick={() => setCartOpen(false)} className="mt-4 text-sm text-indigo-600 hover:underline">
                Parcourir le catalogue →
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem key={item.id} item={item} onInc={() => inc(item.id)} onDec={() => dec(item.id)} onRemove={() => remove(item.id)} />
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-5 bg-gray-50">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-500">Sous-total</span>
              <span className="text-sm text-gray-700">{totalPrice.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">Livraison</span>
              <span className="text-sm text-green-600 font-medium">Gratuite</span>
            </div>
            <div className="flex justify-between items-center mb-5">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-xl font-bold text-gray-900">{totalPrice.toFixed(2)} €</span>
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
              Passer la commande
            </button>
            <button onClick={() => setCart([])} className="w-full mt-2 text-xs text-gray-400 hover:text-red-400 py-1.5 transition-colors">
              Vider le panier
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

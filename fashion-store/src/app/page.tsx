"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Sculpted Linen Dress",
    category: "Dresses",
    price: 129,
    image: "/images/product-1.jpg",
    badge: "New",
  },
  {
    id: 2,
    name: "Relaxed Wool Blazer",
    category: "Outerwear",
    price: 189,
    image: "/images/product-2.jpg",
  },
  {
    id: 3,
    name: "Classic Tailored Trousers",
    category: "Trousers",
    price: 99,
    oldPrice: 129,
    image: "/images/product-3.jpg",
    badge: "Sale",
  },
  {
    id: 4,
    name: "Minimal Cotton Shirt",
    category: "Tops",
    price: 79,
    image: "/images/product-4.jpg",
  },
  {
    id: 5,
    name: "Structured Leather Bag",
    category: "Accessories",
    price: 159,
    image: "/images/product-5.jpg",
    badge: "New",
  },
  {
    id: 6,
    name: "Everyday Knit Sweater",
    category: "Knitwear",
    price: 89,
    oldPrice: 109,
    image: "/images/product-6.jpg",
    badge: "Sale",
  },
];

const categories = [
  "All",
  "Dresses",
  "Tops",
  "Outerwear",
  "Trousers",
  "Accessories",
  "Knitwear",
];

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [bagCount, setBagCount] = useState(0);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        activeCategory === "All" || product.category === activeCategory;

      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#171717]">
      {/* Announcement */}
      <div className="bg-[#171717] px-4 py-2.5 text-center text-xs tracking-[0.18em] text-white">
        FREE SHIPPING ON ORDERS OVER $100
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f4ef]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          {/* Mobile menu */}
          <button
            onClick={() => setMobileMenu(true)}
            className="lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <a
            href="#"
            className="absolute left-1/2 -translate-x-1/2 text-2xl font-black tracking-[0.2em] lg:static lg:translate-x-0"
          >
            MAISON
          </a>

          {/* Desktop navigation */}
          <nav className="ml-16 hidden items-center gap-8 text-sm lg:flex">
            <a href="#new" className="transition hover:text-black/50">
              New Arrivals
            </a>
            <a href="#shop" className="transition hover:text-black/50">
              Shop
            </a>
            <a href="#collection" className="transition hover:text-black/50">
              Collection
            </a>
            <a href="#about" className="transition hover:text-black/50">
              About
            </a>
          </nav>

          {/* Header actions */}
          <div className="ml-auto flex items-center gap-5">
            <button
              onClick={() => setSearchOpen((current) => !current)}
              aria-label="Search"
              className="transition hover:text-black/50"
            >
              <Search size={20} />
            </button>

            <button
              aria-label="Favorites"
              className="hidden transition hover:text-black/50 sm:block"
            >
              <Heart size={20} />
            </button>

            <button
              aria-label="Shopping bag"
              className="relative transition hover:text-black/50"
            >
              <ShoppingBag size={20} />

              {bagCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#171717] text-[9px] text-white">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-black/10 px-5 py-4">
            <div className="mx-auto flex max-w-7xl items-center gap-3">
              <Search size={18} className="text-black/40" />

              <input
                autoFocus
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-black/30"
              />

              <button
                onClick={() => {
                  setSearch("");
                  setSearchOpen(false);
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {mobileMenu && (
        <div className="fixed inset-0 z-[100] bg-[#f7f4ef] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xl font-black tracking-[0.15em]">
              MAISON
            </span>

            <button onClick={() => setMobileMenu(false)}>
              <X size={25} />
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-8 text-3xl font-medium">
            <a href="#new" onClick={() => setMobileMenu(false)}>
              New Arrivals
            </a>
            <a href="#shop" onClick={() => setMobileMenu(false)}>
              Shop
            </a>
            <a href="#collection" onClick={() => setMobileMenu(false)}>
              Collection
            </a>
            <a href="#about" onClick={() => setMobileMenu(false)}>
              About
            </a>
          </nav>
        </div>
      )}

      {/* Hero */}
      <section
        id="new"
        className="relative min-h-[680px] overflow-hidden bg-[#ded8cf]"
      >
        <img
          src="/images/hero.jpg"
          alt="New fashion collection"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-end px-5 pb-16 lg:px-8">
          <div className="max-w-xl text-white">
            <p className="mb-5 text-xs font-bold tracking-[0.3em]">
              AUTUMN / WINTER 2026
            </p>

            <h1 className="text-5xl font-light leading-[0.95] tracking-tight sm:text-7xl">
              Designed
              <br />
              for <i>everyday.</i>
            </h1>

            <p className="mt-7 max-w-md text-sm leading-7 text-white/80">
              Timeless silhouettes, considered materials, and effortless
              pieces designed to become part of your everyday wardrobe.
            </p>

            <a
              href="#shop"
              className="mt-8 inline-flex items-center gap-3 bg-white px-7 py-4 text-xs font-bold tracking-[0.15em] text-black transition hover:bg-black hover:text-white"
            >
              SHOP THE COLLECTION
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="text-xs font-bold tracking-[0.25em] text-black/50">
          THE MAISON PHILOSOPHY
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-light leading-tight sm:text-5xl">
          Fashion should feel effortless, personal, and built to last.
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-black/55">
          We create modern essentials with a focus on quality, simplicity, and
          thoughtful design. Every piece is made to work beyond the season.
        </p>
      </section>

      {/* Categories */}
      <section id="shop" className="border-y border-black/10">
        <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 text-xs font-bold tracking-[0.12em] transition ${
                  activeCategory === category
                    ? "border-b border-black pb-2"
                    : "text-black/40 hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product section */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-black/40">
              CURATED FOR YOU
            </p>

            <h2 className="mt-3 text-3xl font-light">New Arrivals</h2>
          </div>

          <span className="hidden text-xs text-black/40 sm:block">
            {filteredProducts.length} PRODUCTS
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center text-black/50">
            No products found.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#e8e3dc]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  {product.badge && (
                    <span className="absolute left-3 top-3 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
                      {product.badge}
                    </span>
                  )}

                  <button
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={`Favorite ${product.name}`}
                    className="absolute right-3 top-3 rounded-full bg-white p-2.5 transition hover:bg-black hover:text-white"
                  >
                    <Heart
                      size={16}
                      fill={
                        favorites.includes(product.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <button
                    onClick={() => setBagCount((count) => count + 1)}
                    className="absolute bottom-0 left-0 right-0 translate-y-full bg-black py-4 text-xs font-bold tracking-[0.15em] text-white transition-transform duration-300 group-hover:translate-y-0"
                  >
                    ADD TO BAG
                  </button>
                </div>

                <div className="pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-medium">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-xs text-black/40">
                        {product.category}
                      </p>
                    </div>

                    <div className="text-right text-sm">
                      <p>${product.price}</p>

                      {product.oldPrice && (
                        <p className="text-xs text-black/35 line-through">
                          ${product.oldPrice}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Collection */}
      <section
        id="collection"
        className="relative min-h-[600px] overflow-hidden bg-[#c7bdb1]"
      >
        <img
          src="/images/product-5.jpg"
          alt="Maison collection"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/25" />

        <div className="relative mx-auto flex min-h-[600px] max-w-7xl items-center justify-center px-6 text-center text-white">
          <div>
            <p className="text-xs font-bold tracking-[0.3em]">
              THE COLLECTION
            </p>

            <h2 className="mt-5 text-5xl font-light sm:text-7xl">
              Quiet
              <br />
              <i>confidence.</i>
            </h2>

            <a
              href="#shop"
              className="mt-8 inline-flex items-center gap-3 border border-white px-7 py-4 text-xs font-bold tracking-[0.15em] transition hover:bg-white hover:text-black"
            >
              EXPLORE COLLECTION
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-black/40">
            CUSTOMER NOTES
          </p>

          <h2 className="mt-3 text-3xl font-light">Loved by our community</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              text: "The quality is incredible. Everything feels considered and beautifully made.",
              name: "Sophie M.",
            },
            {
              text: "Exactly the kind of timeless pieces I was looking for. The fit is perfect.",
              name: "Emma R.",
            },
            {
              text: "Minimal, elegant, and easy to wear. Maison has become my go-to.",
              name: "Olivia K.",
            },
          ].map((review) => (
            <div
              key={review.name}
              className="border border-black/10 bg-white p-7"
            >
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="mt-6 text-sm leading-7 text-black/60">
                &ldquo;{review.text}&rdquo;
              </p>

              <p className="mt-6 text-xs font-bold tracking-wider">
                {review.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#171717] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-white/40">
              OUR STORY
            </p>

            <h2 className="mt-5 text-4xl font-light leading-tight sm:text-5xl">
              Less trend.
              <br />
              More <i>timeless.</i>
            </h2>
          </div>

          <div className="flex items-center">
            <p className="text-sm leading-8 text-white/55">
              Maison was created with a simple idea: great clothes do not need
              to shout. We believe in thoughtful silhouettes, beautiful
              fabrics, and pieces that become more valuable with every wear.
              Our collections are designed for modern life and made to live
              beyond a single season.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#ded8cf]">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="text-xs font-bold tracking-[0.25em]">
            STAY IN THE KNOW
          </p>

          <h2 className="mt-4 text-3xl font-light sm:text-4xl">
            Join the Maison list.
          </h2>

          <p className="mt-4 text-sm text-black/50">
            New collections, exclusive offers, and inspiration delivered to
            your inbox.
          </p>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="mx-auto mt-8 flex max-w-lg border-b border-black"
          >
            <input
              type="email"
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-black/40"
            />

            <button
              type="submit"
              className="px-3 text-xs font-bold tracking-[0.15em]"
            >
              SIGN UP
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171717] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xl font-black tracking-[0.2em]">MAISON</p>

              <p className="mt-5 max-w-xs text-sm leading-7 text-white/40">
                Contemporary fashion designed for everyday life.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em]">
                SHOP
              </p>

              <div className="mt-5 flex flex-col gap-3 text-sm text-white/50">
                <a href="#shop">New Arrivals</a>
                <a href="#shop">Dresses</a>
                <a href="#shop">Tops</a>
                <a href="#shop">Accessories</a>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em]">
                INFORMATION
              </p>

              <div className="mt-5 flex flex-col gap-3 text-sm text-white/50">
                <a href="#about">About Us</a>
                <a href="#">Shipping & Returns</a>
                <a href="#">Size Guide</a>
                <a href="#">Contact</a>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em]">
                FOLLOW
              </p>

              <div className="mt-5 flex gap-5 text-sm text-white/50">
                <a href="#">Instagram</a>
                <a href="#">Pinterest</a>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-7 text-xs text-white/30">
            © {new Date().getFullYear()} Maison. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

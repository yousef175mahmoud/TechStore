import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { categories, products } from '../data/products.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Newsletter from '../components/Newsletter.jsx';
import './ProductsPage.css';

function ProductsPage() {
  const loc = useLocation();
  const params = new URLSearchParams(loc.search);
  const [query, setQuery] = useState(params.get('search') || '');
  const [cat, setCat] = useState(params.get('category') || 'All products');
  const [sort, setSort] = useState(params.get('sort') || 'featured');
  const [page, setPage] = useState(1);

  // Re-read the filters whenever the URL changes (e.g. clicking "Phones" in the menu
  // while already on /products). Without this, useState would only read the URL once.
  useEffect(() => {
    const p = new URLSearchParams(loc.search);
    setQuery(p.get('search') || '');
    setCat(p.get('category') || 'All products');
    setSort(p.get('sort') || 'featured');
  }, [loc.search]);
  const filtered = useMemo(() => {
    let out = [...products];
    if (cat !== 'All products') out = out.filter((p) => p.category === cat);
    if (query)
      out = out.filter((p) =>
        (p.name + ' ' + p.brand + ' ' + p.category)
          .toLowerCase()
          .includes(query.toLowerCase()),
      );
    if (sort === 'price-low') out.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') out.sort((a, b) => b.price - a.price);
    if (sort === 'popular')
      out.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return out;
  }, [cat, sort, query]);
  useEffect(() => setPage(1), [cat, sort, query]);
  return (
    <>
      <div className="page-top">
        <Breadcrumb items={[{ label: 'Shop' }]} />
        <div className="page-title-row">
          <div>
            <span className="eyebrow">THOUGHTFULLY CHOSEN, JUST FOR YOU</span>
            <h1>
              A good place
              <br />
              <em>to start.</em>
            </h1>
          </div>
          <p>
            Fewer things to scroll through. More things you’ll actually love. Find what
            feels right.
          </p>
        </div>
      </div>
      <section className="catalog section">
        <div className="catalog-tools">
          <div className="category-filters">
            {categories.map((c) => (
              <button
                key={c}
                className={cat === c ? 'active' : ''}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="catalog-controls">
            <label className="catalog-search">
              <Search size={16} />
              <input
                placeholder="Find something…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button onClick={() => setQuery('')} aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </label>
            <label className="sort-select">
              <span>SORT</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="popular">Most popular</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <ChevronDown size={15} />
            </label>
          </div>
        </div>
        <div className="results-line">
          <span>
            {filtered.length} good {filtered.length === 1 ? 'thing' : 'things'}
            {cat !== 'All products' ? ' in ' + cat : ''}
          </span>
          <span>
            Showing {Math.min((page - 1) * 12 + 1, filtered.length)}–
            {Math.min(page * 12, filtered.length)} of {filtered.length}
          </span>
        </div>
        <ProductGrid items={filtered.slice((page - 1) * 12, page * 12)} promo />
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>
          <span>
            {page} <i>/</i> {Math.max(1, Math.ceil(filtered.length / 12))}
          </span>
          <button
            disabled={page >= Math.ceil(filtered.length / 12)}
            onClick={() => setPage(page + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </section>
      <Newsletter />
    </>
  );
}

export default ProductsPage;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const heroImages = [
  '/tshirt.jpg',
  '/jeans.jpg',
  '/overcoat.jpg',
  '/trousers.jpg',
  '/oxford.jpg',
  '/crewneck.jpg'
];

const HomePage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % heroImages.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden bg-[#f8f7f3]">
      <section className="relative">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pb-12 pt-9 sm:px-8 sm:pb-16 sm:pt-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:px-12 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="order-2 flex flex-col justify-center lg:order-1 lg:py-10"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-stone-400" />
              <p className="section-kicker">The essential collection</p>
            </div>
            <h1 className="max-w-xl font-serif text-[clamp(3.1rem,6.1vw,6.25rem)] leading-[0.91] tracking-[-0.055em] text-stone-900">
              Less, but
              <br />
              <span className="italic text-stone-500">better.</span>
            </h1>
            <p className="mt-7 max-w-md text-sm leading-7 text-stone-500 sm:text-base sm:leading-8">
              A considered wardrobe of everyday pieces. Clean silhouettes, thoughtful details and styles made to work beyond a single season.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/shop" className="btn-primary">
                Explore the store <ArrowRight size={15} />
              </Link>
              <Link to="/collections" className="btn-secondary">
                View collections
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-stone-200 pt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-stone-400 sm:mt-16">
              <span>Everyday wardrobe</span>
              <span className="hidden h-1 w-1 rounded-full bg-stone-300 sm:block" />
              <span>Timeless essentials</span>
              <span className="hidden h-1 w-1 rounded-full bg-stone-300 sm:block" />
              <span>Designed to repeat</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut', delay: 0.08 }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-[5/4] min-h-[280px] overflow-hidden bg-[#e8e6df] sm:aspect-[6/5] lg:aspect-[4/5] lg:min-h-[590px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={heroImages[currentIndex]}
                  alt="Featured pieces from the Koda essentials collection"
                  initial={{ opacity: 0, scale: 1.035 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
              <div className="absolute left-5 top-5 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white sm:left-7 sm:top-7">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Koda / The essentials
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/70">A study in simplicity</p>
                  <p className="mt-1 font-serif text-2xl italic sm:text-3xl">The everyday edit.</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {heroImages.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      aria-label={`Show collection image ${index + 1}`}
                      aria-pressed={currentIndex === index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-1 rounded-full transition-all duration-300 ${currentIndex === index ? 'w-7 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.16em] text-stone-400">
              <span>01 — 06 / Collection imagery</span>
              <span>Move with intention</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-[#efeee8]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-5 py-7 sm:grid-cols-3 sm:gap-8 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <span className="font-serif text-2xl italic text-stone-400">01</span>
            <div><p className="text-xs font-semibold text-stone-800">Thoughtful design</p><p className="mt-1 text-[11px] text-stone-500">Simple forms, considered details.</p></div>
          </div>
          <div className="flex items-center gap-4 sm:justify-center">
            <span className="font-serif text-2xl italic text-stone-400">02</span>
            <div><p className="text-xs font-semibold text-stone-800">Everyday versatility</p><p className="mt-1 text-[11px] text-stone-500">Pieces that fit into your routine.</p></div>
          </div>
          <div className="flex items-center gap-4 sm:justify-end">
            <span className="font-serif text-2xl italic text-stone-400">03</span>
            <div><p className="text-xs font-semibold text-stone-800">A simpler choice</p><p className="mt-1 text-[11px] text-stone-500">A focused edit, easy to explore.</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-12">
          <div>
            <p className="section-kicker mb-3">Selected for the season</p>
            <h2 className="font-serif text-4xl tracking-tight text-stone-900 sm:text-5xl">The latest edit</h2>
            <p className="mt-3 max-w-sm text-xs leading-6 text-stone-500 sm:text-sm">Discover the pieces that make getting dressed feel effortless.</p>
          </div>
          <Link to="/shop" className="hidden items-center gap-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-600 transition-colors hover:text-stone-950 sm:inline-flex">
            View all pieces <ArrowRight size={14} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-45px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: (index % 3) * 0.07 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        <Link to="/shop" className="btn-secondary mt-10 w-full sm:hidden">
          View all pieces <ArrowRight size={14} />
        </Link>
      </section>

      <section className="bg-[#252622] text-[#f8f7f3]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 px-5 py-14 sm:px-8 md:flex-row md:items-end lg:px-12 lg:py-20">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.23em] text-stone-400">The Koda point of view</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Style should feel
              <br />
              <span className="italic text-stone-400">like second nature.</span>
            </h2>
          </div>
          <Link to="/about" className="inline-flex items-center gap-3 border-b border-stone-500 pb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-200 transition-colors hover:border-white hover:text-white">
            Get to know Koda <ArrowDownRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

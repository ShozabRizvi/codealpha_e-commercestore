import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="bg-[#f8f7f3]">
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="section-kicker mb-5">A little about Koda</p>
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-stone-900 sm:text-6xl lg:text-7xl">
            Less noise.
            <br />
            <span className="italic text-stone-500">More intention.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-stone-500 sm:text-base">
            Koda is a fashion storefront concept built around a simple idea: everyday clothing should be easy to choose, easy to wear and easy to make your own.
          </p>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-12 border-t border-stone-200 pt-10 sm:mt-20 sm:grid-cols-2 sm:gap-16 sm:pt-14">
          <div>
            <p className="section-kicker mb-4">The point of view</p>
            <h2 className="font-serif text-3xl leading-tight text-stone-900">A focused wardrobe, not a crowded one.</h2>
          </div>
          <div className="space-y-5 text-sm leading-7 text-stone-500">
            <p>
              The Koda edit brings together familiar wardrobe pieces: relaxed essentials, considered layers and dependable shapes. The visual language stays quiet so the products remain the focus.
            </p>
            <p>
              The experience is designed to feel straightforward from the first product view to the shopping bag. Browse the catalogue, choose an available size, create an account and try the demonstration order flow.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-5xl flex-col justify-between gap-6 border-t border-stone-200 pt-8 sm:mt-20 sm:flex-row sm:items-center">
          <div>
            <p className="section-kicker mb-2">Explore the edit</p>
            <p className="text-sm text-stone-500">Find the pieces that belong in your everyday rotation.</p>
          </div>
          <Link to="/shop" className="btn-primary">Browse the store <ArrowRight size={15} /></Link>
        </div>

        <p className="mx-auto mt-14 max-w-5xl text-[10px] leading-5 text-stone-400">
          Koda Store is a student-built full-stack demonstration project. Orders placed through this website are demonstration records only; no real payment is collected.
        </p>
      </section>
    </div>
  );
};

export default About;

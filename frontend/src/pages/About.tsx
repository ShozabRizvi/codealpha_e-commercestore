import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <h1 className="text-4xl lg:text-6xl font-bold tracking-tighter text-slate-900 mb-12">
        We believe in less.
      </h1>
      <div className="space-y-8 text-lg font-light text-slate-600 leading-relaxed text-left">
        <p>
          Koda is a reaction to the noise. We are an independent digital architecture 
          and design studio committed to stripping away the unnecessary. We believe that 
          true luxury is found in radical simplicity, uncompromising materials, and a 
          restrained aesthetic.
        </p>
        <p>
          Our garments are engineered for utility and permanence. We reject seasonal 
          trends in favor of a timeless, modular wardrobe—the Essential Collection. 
          Every piece is meticulously crafted to serve as a foundational element of 
          your daily uniform.
        </p>
        <p>
          By removing excess, we reveal what matters. The cut. The drape. The subtle 
          interaction between light and texture. We invite you to experience the clarity 
          that comes with wearing less, but better.
        </p>
      </div>
    </div>
  );
};

export default About;

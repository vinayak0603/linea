import { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import ReviewProduct from "./ReviewProduct";

const CustomStar = ({ filled, className }: { filled: boolean; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className={`w-2.5 h-2.5 ${filled ? 'text-foreground' : 'text-muted-foreground/30'} ${className}`}
  >
    <path
      fillRule="evenodd"
      d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
      clipRule="evenodd"
    />
  </svg>
);

const AccordionItem = ({ title, isOpen, onToggle, children }: any) => (
  <div className="border-b border-border/50 overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full py-8 flex justify-between items-center group"
    >
      <span className={`text-xs uppercase tracking-[0.2em] font-bold transition-colors duration-300 ${isOpen ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
        {title}
      </span>
      <div className="relative w-4 h-4">
        <span className={`absolute top-1/2 left-0 w-full h-[1px] bg-foreground transition-transform duration-500 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
        <span className={`absolute top-0 left-1/2 w-[1px] h-full bg-foreground transition-transform duration-500 ${isOpen ? 'rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
      </div>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pb-10">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const ProductDescription = () => {
  const [openSections, setOpenSections] = useState<string[]>(['description']);

  const toggleSection = (section: string) => {
    setOpenSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  return (
    <div className="mt-20 border-t border-border/50">
      <AccordionItem
        title="Description"
        isOpen={openSections.includes('description')}
        onToggle={() => toggleSection('description')}
      >
        <div className="space-y-6 max-w-xl">
          <p className="text-base font-light text-foreground/80 leading-relaxed">
            The Pantheon earrings embody architectural elegance with their clean, geometric design.
            Inspired by classical Roman architecture, these statement pieces feature a sophisticated
            interplay of curves and angles that catch and reflect light beautifully.
          </p>
          <p className="text-base font-light text-foreground/80 leading-relaxed">
            Each earring is meticulously crafted from premium sterling silver with an 18k gold
            plating, ensuring both durability and luxury. The minimalist aesthetic makes them
            perfect for both everyday wear and special occasions.
          </p>
        </div>
      </AccordionItem>

      <AccordionItem
        title="Details & Material"
        isOpen={openSections.includes('details')}
        onToggle={() => toggleSection('details')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-2xl">
          <div className="flex justify-between py-2 border-b border-border/30">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">SKU</span>
            <span className="text-sm font-light">LE-PTH-001</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/30">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Material</span>
            <span className="text-sm font-light">18k Gold on Silver</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/30">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Collection</span>
            <span className="text-sm font-light">Architectural</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border/30">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Weight</span>
            <span className="text-sm font-light">4.2g (each)</span>
          </div>
        </div>
      </AccordionItem>

      <AccordionItem
        title="Care Instructions"
        isOpen={openSections.includes('care')}
        onToggle={() => toggleSection('care')}
      >
        <div className="space-y-6 max-w-xl">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['Dry cloth cleaning', 'Avoid perfumes', 'Store in pouch', 'No water contact'].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-light text-foreground/70">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground/20" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm font-light text-muted-foreground italic">
            For professional maintenance, please visit our Manhattan atelier or an authorized partner.
          </p>
        </div>
      </AccordionItem>

      <AccordionItem
        title="Customer Reviews"
        isOpen={openSections.includes('reviews')}
        onToggle={() => toggleSection('reviews')}
      >
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="text-5xl font-light">4.8</span>
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <CustomStar key={star} filled={star <= 4.8} />
                  ))}
                </div>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Based on 128 Reviews</p>
            </div>
            <ReviewProduct />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { name: "Sarah M.", text: "Absolutely stunning earrings! The quality is exceptional and they go with everything." },
              { name: "Emma T.", text: "Beautiful craftsmanship and comfortable to wear all day. The gold plating is perfect." }
            ].map((review, i) => (
              <div key={i} className="space-y-4 p-8 bg-secondary/20 rounded-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest font-bold">{review.name}</span>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map(s => <CustomStar key={s} filled={true} />)}
                  </div>
                </div>
                <p className="text-sm font-light text-foreground/70 leading-relaxed italic">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </AccordionItem>
    </div>
  );
};

export default ProductDescription;
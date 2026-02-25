import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Pagination from "./Pagination";
import pantheonImage from "@/assets/pantheon.jpg";
import eclipseImage from "@/assets/eclipse.jpg";
import haloImage from "@/assets/halo.jpg";
import obliqueImage from "@/assets/oblique.jpg";
import lintelImage from "@/assets/lintel.jpg";
import shadowlineImage from "@/assets/shadowline.jpg";
import organicEarring from "@/assets/organic-earring.png";
import linkBracelet from "@/assets/link-bracelet.png";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  isNew?: boolean;
}

const products: Product[] = [
  { id: 1, name: "Pantheon", category: "Earrings", price: "€2,850", image: pantheonImage, isNew: true },
  { id: 2, name: "Eclipse", category: "Bracelets", price: "€3,200", image: eclipseImage },
  { id: 3, name: "Halo", category: "Earrings", price: "€1,950", image: haloImage, isNew: true },
  { id: 4, name: "Oblique", category: "Earrings", price: "€1,650", image: obliqueImage },
  { id: 5, name: "Lintel", category: "Earrings", price: "€2,250", image: lintelImage },
  { id: 6, name: "Shadowline", category: "Bracelets", price: "€3,950", image: shadowlineImage },
  { id: 7, name: "Meridian", category: "Earrings", price: "€2,450", image: pantheonImage },
  { id: 8, name: "Vertex", category: "Bracelets", price: "€2,800", image: eclipseImage },
  { id: 9, name: "Apex", category: "Earrings", price: "€1,550", image: haloImage },
  { id: 10, name: "Zenith", category: "Earrings", price: "€1,850", image: obliqueImage },
  { id: 11, name: "Prism", category: "Earrings", price: "€2,050", image: lintelImage },
  { id: 12, name: "Radiant", category: "Bracelets", price: "€3,650", image: shadowlineImage },
  { id: 13, name: "Stellar", category: "Earrings", price: "€2,150", image: pantheonImage },
  { id: 14, name: "Cosmos", category: "Bracelets", price: "€2,950", image: eclipseImage },
  { id: 15, name: "Aurora", category: "Earrings", price: "€1,750", image: haloImage },
  { id: 16, name: "Nebula", category: "Earrings", price: "€1,850", image: obliqueImage },
  { id: 17, name: "Orbit", category: "Earrings", price: "€2,350", image: lintelImage },
  { id: 18, name: "Galaxy", category: "Bracelets", price: "€3,450", image: shadowlineImage },
  { id: 19, name: "Lunar", category: "Earrings", price: "€2,050", image: pantheonImage },
  { id: 20, name: "Solar", category: "Bracelets", price: "€3,150", image: eclipseImage },
  { id: 21, name: "Astral", category: "Earrings", price: "€1,650", image: haloImage },
  { id: 22, name: "Cosmic", category: "Earrings", price: "€1,950", image: obliqueImage },
  { id: 23, name: "Celestial", category: "Earrings", price: "€2,250", image: lintelImage },
  { id: 24, name: "Ethereal", category: "Bracelets", price: "€3,750", image: shadowlineImage },
];

const ProductGrid = () => {
  return (
    <section className="w-full px-responsive mb-responsive mt-12">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-10 md:gap-y-16">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (index % 4) * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to={`/product/${product.id}`} className="group block">
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-[#F9F9F9] rounded-sm shadow-sm transition-all duration-700 group-hover:shadow-premium">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                />
                <img
                  src={product.category === "Earrings" ? organicEarring : linkBracelet}
                  alt={`${product.name} lifestyle`}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100"
                />
                {product.isNew && (
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 text-[8px] tracking-[0.2em] font-bold">
                    NEW
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.02] transition-colors" />
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                  {product.category}
                </p>
                <div className="flex justify-between items-start">
                  <h3 className="text-base font-light text-foreground group-hover:underline decoraion-1 underline-offset-4 transition-all tracking-tight">
                    {product.name}
                  </h3>
                  <p className="text-sm font-medium text-foreground">
                    {product.price}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-20">
        <Pagination />
      </div>
    </section>
  );
};

export default ProductGrid;
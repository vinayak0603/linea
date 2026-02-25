import circularCollection from "@/assets/circular-collection.png";
import organicEarring from "@/assets/organic-earring.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const OneThirdTwoThirdsSection = () => {
  return (
    <section className="w-full mb-responsive px-responsive">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-1 group"
        >
          <Link to="/category/rings" className="block relative h-[500px] lg:h-[700px] mb-8 overflow-hidden rounded-sm shadow-sm group-hover:shadow-premium transition-all duration-500">
            <img
              src={organicEarring}
              alt="Artisan crafted jewelry"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            <div className="absolute top-8 right-8">
              <ArrowRight className="text-white opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-500" size={24} />
            </div>
          </Link>
          <div className="px-2">
            <h3 className="text-xl font-light text-foreground mb-2">
              Artisan Craft
            </h3>
            <p className="text-sm font-light text-muted-foreground leading-relaxed">
              Handcrafted pieces with meticulous attention to detail and materiality.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-2 group"
        >
          <Link to="/category/necklaces" className="block relative h-[500px] lg:h-[700px] mb-8 overflow-hidden rounded-sm shadow-sm group-hover:shadow-premium transition-all duration-500">
            <img
              src={circularCollection}
              alt="Circular jewelry collection"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            <div className="absolute top-8 right-8">
              <ArrowRight className="text-white opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-500" size={24} />
            </div>
          </Link>
          <div className="px-2">
            <h3 className="text-xl font-light text-foreground mb-2">
              Circular Elements
            </h3>
            <p className="text-sm font-light text-muted-foreground leading-relaxed max-w-md">
              Geometric perfection meets contemporary minimalism in our signature circular series.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OneThirdTwoThirdsSection;
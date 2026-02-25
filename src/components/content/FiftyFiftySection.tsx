import earringsCollection from "@/assets/earrings-collection.png";
import linkBracelet from "@/assets/link-bracelet.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const FiftyFiftySection = () => {
  return (
    <section className="w-full mb-responsive px-responsive">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="group"
        >
          <Link to="/category/earrings" className="block relative overflow-hidden rounded-sm aspect-square mb-8">
            <img
              src={earringsCollection}
              alt="Earrings collection"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            <div className="absolute bottom-8 left-8">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white/90 backdrop-blur-sm px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-semibold"
              >
                Shop Earrings
              </motion.div>
            </div>
          </Link>
          <div className="px-2">
            <h3 className="text-xl font-light text-foreground mb-2">
              Organic Forms
            </h3>
            <p className="text-sm font-light text-muted-foreground leading-relaxed max-w-sm">
              Nature-inspired pieces with fluid, sculptural details that capture the essence of movement.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="group"
        >
          <Link to="/category/bracelets" className="block relative overflow-hidden rounded-sm aspect-square mb-8">
            <img
              src={linkBracelet}
              alt="Chain link bracelet"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            <div className="absolute bottom-8 left-8">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white/90 backdrop-blur-sm px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-semibold"
              >
                Shop Bracelets
              </motion.div>
            </div>
          </Link>
          <div className="px-2">
            <h3 className="text-xl font-light text-foreground mb-2">
              Chain Collection
            </h3>
            <p className="text-sm font-light text-muted-foreground leading-relaxed max-w-sm">
              Refined links and connections in precious metals, designed to be worn every day.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FiftyFiftySection;
import founders from "@/assets/founders.png";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const EditorialSection = () => {
  return (
    <section className="w-full mb-responsive px-responsive">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 max-w-xl"
        >
          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[10px] uppercase tracking-[0.3em] font-semibold text-muted-foreground"
            >
              Our Philosophy
            </motion.p>
            <h2 className="text-fluid-h2 font-light text-foreground leading-[1.2] tracking-tight">
              Jewelry Drawn From <br /> <span className="italic">Shadows and Lines.</span>
            </h2>
          </div>

          <p className="text-base font-light text-muted-foreground leading-relaxed">
            Linea was born from the meeting of two minds who saw beauty not just in ornament, but in structure.
            With backgrounds spanning architecture and fine arts, the founders believed that jewelry could be more
            than decoration — it could be an extension of space, light, and line.
          </p>

          <Link to="/about/our-story" className="group inline-flex items-center gap-4 text-xs uppercase tracking-[0.2em] font-semibold text-foreground">
            <span>Read our full story</span>
            <div className="w-10 h-[1px] bg-foreground transition-all duration-300 group-hover:w-16" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="order-first md:order-last"
        >
          <div className="relative aspect-square overflow-hidden rounded-sm shadow-premium group">
            <img
              src={founders}
              alt="Linea founders - two women in minimalist jewelry"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 border border-white/20 m-4 rounded-sm" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EditorialSection;
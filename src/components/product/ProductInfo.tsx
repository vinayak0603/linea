import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { Minus, Plus, Heart, Share2 } from "lucide-react";
import { motion } from "framer-motion";

const ProductInfo = () => {
  const [quantity, setQuantity] = useState(1);

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <div className="space-y-10 lg:sticky lg:top-32">
      {/* Breadcrumb - desktop only */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="hidden lg:block"
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/" className="text-[10px] uppercase tracking-widest hover:text-foreground transition-colors">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="scale-75 opacity-30" />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/category/earrings" className="text-[10px] uppercase tracking-widest hover:text-foreground transition-colors">Earrings</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="scale-75 opacity-30" />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-[10px] uppercase tracking-widest font-semibold">Pantheon</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </motion.div>

      {/* Title & Price */}
      <div className="space-y-4">
        <div className="flex justify-between items-start gap-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-muted-foreground mb-3">Architectural Series</p>
            <h1 className="text-fluid-h2 font-light text-foreground tracking-tight leading-tight">Pantheon Earrings</h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-right pt-2"
          >
            <p className="text-2xl font-light text-foreground">€2,850</p>
          </motion.div>
        </div>
      </div>

      {/* Quick Specs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-6 pt-6 border-t border-border/50"
      >
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-1.5">
            <h3 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Material</h3>
            <p className="text-sm font-light text-foreground">18k Gold Plated Sterling Silver</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Dimensions</h3>
            <p className="text-sm font-light text-foreground">2.5cm x 1.2cm</p>
          </div>
        </div>

        <div className="space-y-2.5 pt-4">
          <h3 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground italic">Editor's notes</h3>
          <p className="text-base font-light text-foreground/80 italic leading-relaxed">
            "A modern interpretation of classical architecture, these earrings bridge timeless elegance with contemporary minimalism. They define space through line and shadow."
          </p>
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-8"
      >
        <div className="flex items-center justify-between group">
          <span className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground">Quantity</span>
          <div className="flex items-center border border-border/60 hover:border-foreground transition-colors duration-300">
            <Button
              variant="ghost"
              size="sm"
              onClick={decrementQuantity}
              className="h-12 w-12 p-0 hover:bg-transparent rounded-none border-none text-foreground/40 hover:text-foreground transition-colors"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="h-12 flex items-center px-6 text-sm font-medium min-w-14 justify-center">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={incrementQuantity}
              className="h-12 w-12 p-0 hover:bg-transparent rounded-none border-none text-foreground/40 hover:text-foreground transition-colors"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            className="flex-1 h-14 bg-foreground text-background hover:bg-neutral-800 transition-all duration-300 font-light text-xs uppercase tracking-[0.2em] rounded-none group relative overflow-hidden"
          >
            <span className="relative z-10">Add to Bag</span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Button>
          <Button
            variant="outline"
            className="w-14 h-14 rounded-none border-border/60 hover:bg-background hover:border-foreground transition-all duration-300 group"
          >
            <Heart className="h-4 w-4 group-hover:fill-current transition-colors" strokeWidth={1.5} />
          </Button>
        </div>

        <div className="flex justify-center pt-2">
          <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors font-semibold">
            <Share2 size={12} strokeWidth={1.5} />
            Share this product
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductInfo;
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Pagination = () => {
  return (
    <section className="w-full py-12 flex justify-center">
      <div className="flex items-center gap-8">
        <Button
          variant="ghost"
          size="sm"
          className="p-0 hover:bg-transparent text-muted-foreground hover:text-foreground disabled:opacity-20 transition-all duration-300 flex items-center gap-2 group"
          disabled
        >
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
          <span className="text-[10px] uppercase tracking-widest font-bold">Prev</span>
        </Button>

        <div className="flex items-center gap-6">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`text-[11px] uppercase tracking-widest font-bold transition-all duration-300 relative ${page === 1 ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              {page}
              {page === 1 && (
                <motion.div
                  layoutId="activePage"
                  className="absolute -bottom-1 left-0 right-0 h-[1px] bg-foreground"
                />
              )}
            </button>
          ))}
          <span className="text-[11px] text-muted-foreground/30 font-bold tracking-widest">...</span>
          <button className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-all duration-300">8</button>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="p-0 hover:bg-transparent text-muted-foreground hover:text-foreground transition-all duration-300 flex items-center gap-2 group"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Next</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
        </Button>
      </div>
    </section>
  );
};

export default Pagination;
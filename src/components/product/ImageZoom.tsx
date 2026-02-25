import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface ImageZoomProps {
  images: string[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

const ImageZoom = ({ images, initialIndex, isOpen, onClose }: ImageZoomProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscKey);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscKey);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      const imageElement = scrollRef.current.children[0]?.children[initialIndex] as HTMLElement;
      if (imageElement) {
        imageElement.scrollIntoView({ behavior: 'auto' });
      }
    }
  }, [isOpen, initialIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl flex flex-col"
        >
          {/* Header */}
          <div className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-10">
            <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
              Gallery View
            </div>
            <button
              onClick={onClose}
              className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors"
            >
              <span className="text-[10px] uppercase tracking-widest font-bold">Close</span>
              <X className="h-4 w-4 transition-transform group-hover:rotate-90 duration-500" strokeWidth={1} />
            </button>
          </div>

          {/* Scrollable image container */}
          <div ref={scrollRef} className="flex-1 w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory">
            <div className="w-full">
              {images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ margin: "-200px" }}
                  className="w-full min-h-screen flex justify-center items-center p-12 lg:p-32 snap-start"
                >
                  <img
                    src={image}
                    alt={`Product view ${index + 1}`}
                    className="w-full max-w-5xl h-auto object-contain shadow-2xl rounded-sm"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer / Counter */}
          <div className="absolute bottom-0 left-0 w-full p-8 flex justify-center z-10 bg-gradient-to-t from-white to-transparent">
            <div className="flex gap-4">
              {images.map((_, i) => (
                <div key={i} className={`h-1 w-1 rounded-full ${i === initialIndex ? 'bg-foreground' : 'bg-border'}`} />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageZoom;
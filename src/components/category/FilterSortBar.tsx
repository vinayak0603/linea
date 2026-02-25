import { useState } from "react";
import { X, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface FilterSortBarProps {
  filtersOpen: boolean;
  setFiltersOpen: (open: boolean) => void;
  itemCount: number;
}

const FilterSortBar = ({ filtersOpen, setFiltersOpen, itemCount }: FilterSortBarProps) => {
  const [sortBy, setSortBy] = useState("featured");

  const categories = ["Earrings", "Bracelets", "Rings", "Necklaces"];
  const priceRanges = ["Under €1,000", "€1,000 - €2,000", "€2,000 - €3,000", "Over €3,000"];
  const materials = ["Gold", "Silver", "Rose Gold", "Platinum"];

  return (
    <section className="sticky top-16 z-30 w-full bg-white/70 backdrop-blur-xl border-b border-border/50 transition-all duration-300">
      <div className="px-responsive py-3 md:py-4 flex justify-between items-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] uppercase tracking-[0.2em] font-semibold text-muted-foreground"
        >
          {itemCount} Results
        </motion.p>

        <div className="flex items-center gap-6">
          <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="group p-0 text-[11px] uppercase tracking-widest font-semibold hover:bg-transparent flex items-center gap-2"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 duration-500" />
                <span>Filters</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[350px] bg-white border-l border-border/50 shadow-2xl p-0 flex flex-col">
              <div className="p-8 border-b border-border/50 flex justify-between items-center">
                <SheetTitle className="text-sm uppercase tracking-[0.2em] font-bold">Filters</SheetTitle>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-12">
                {/* Category Filter */}
                <div className="space-y-6">
                  <h3 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Category</h3>
                  <div className="space-y-4">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-3 group cursor-pointer">
                        <Checkbox id={category} className="border-border rounded-none data-[state=checked]:bg-foreground data-[state=checked]:border-foreground transition-all duration-300" />
                        <Label htmlFor={category} className="text-sm font-light text-foreground cursor-pointer group-hover:pl-2 transition-all duration-300">
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="space-y-6">
                  <h3 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Price</h3>
                  <div className="space-y-4">
                    {priceRanges.map((range) => (
                      <div key={range} className="flex items-center space-x-3 group cursor-pointer">
                        <Checkbox id={range} className="border-border rounded-none data-[state=checked]:bg-foreground data-[state=checked]:border-foreground transition-all duration-300" />
                        <Label htmlFor={range} className="text-sm font-light text-foreground cursor-pointer group-hover:pl-2 transition-all duration-300">
                          {range}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Material Filter */}
                <div className="space-y-6">
                  <h3 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Material</h3>
                  <div className="space-y-4">
                    {materials.map((material) => (
                      <div key={material} className="flex items-center space-x-3 group cursor-pointer">
                        <Checkbox id={material} className="border-border rounded-none data-[state=checked]:bg-foreground data-[state=checked]:border-foreground transition-all duration-300" />
                        <Label htmlFor={material} className="text-sm font-light text-foreground cursor-pointer group-hover:pl-2 transition-all duration-300">
                          {material}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 bg-secondary/30 flex gap-4">
                <Button className="flex-1 rounded-none bg-foreground text-background hover:bg-foreground/90 transition-all font-light text-xs uppercase tracking-widest py-6">
                  Apply
                </Button>
                <Button variant="outline" className="flex-1 rounded-none border-border hover:bg-background transition-all font-light text-xs uppercase tracking-widest py-6">
                  Clear All
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          <div className="h-4 w-[1px] bg-border" />

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-auto border-none bg-transparent p-0 text-[11px] uppercase tracking-widest font-semibold focus:ring-0 shadow-none flex items-center gap-2 group">
              <SelectValue />
              <ChevronDown className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
            </SelectTrigger>
            <SelectContent className="bg-white/90 backdrop-blur-xl border-border/50 rounded-none shadow-premium animate-fade-in p-2 min-w-[200px]">
              <SelectItem value="featured" className="text-[11px] uppercase tracking-widest font-medium py-3 px-4 focus:bg-secondary rounded-none">Featured</SelectItem>
              <SelectItem value="price-low" className="text-[11px] uppercase tracking-widest font-medium py-3 px-4 focus:bg-secondary rounded-none">Price: Low to High</SelectItem>
              <SelectItem value="price-high" className="text-[11px] uppercase tracking-widest font-medium py-3 px-4 focus:bg-secondary rounded-none">Price: High to Low</SelectItem>
              <SelectItem value="newest" className="text-[11px] uppercase tracking-widest font-medium py-3 px-4 focus:bg-secondary rounded-none">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
};

export default FilterSortBar;
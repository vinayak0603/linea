import { ArrowRight, X, Minus, Plus, Search, Heart, ShoppingBag as ShoppingBagIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import ShoppingBag from "./ShoppingBag";
import pantheonImage from "@/assets/pantheon.jpg";
import eclipseImage from "@/assets/eclipse.jpg";
import haloImage from "@/assets/halo.jpg";

interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity: number;
  category: string;
}

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [offCanvasType, setOffCanvasType] = useState<'favorites' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShoppingBagOpen, setIsShoppingBagOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Shopping bag state with 3 mock items
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Pantheon",
      price: "€2,850",
      image: pantheonImage,
      quantity: 1,
      category: "Earrings"
    },
    {
      id: 2,
      name: "Eclipse",
      price: "€3,200",
      image: eclipseImage,
      quantity: 1,
      category: "Bracelets"
    },
    {
      id: 3,
      name: "Halo",
      price: "€1,950",
      image: haloImage,
      quantity: 1,
      category: "Earrings"
    }
  ]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(items => items.filter(item => item.id !== id));
    } else {
      setCartItems(items =>
        items.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // Preload dropdown images for faster display
  useEffect(() => {
    const imagesToPreload = [
      "/rings-collection.png",
      "/earrings-collection.png",
      "/arcus-bracelet.png",
      "/span-bracelet.png",
      "/founders.png"
    ];

    imagesToPreload.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const popularSearches = [
    "Gold Rings",
    "Silver Necklaces",
    "Pearl Earrings",
    "Designer Bracelets",
    "Wedding Rings",
    "Vintage Collection"
  ];

  const navItems = [
    {
      name: "Shop",
      href: "/category/shop",
      submenuItems: [
        "Rings",
        "Necklaces",
        "Earrings",
        "Bracelets",
        "Watches"
      ],
      images: [
        { src: "/rings-collection.png", alt: "Rings Collection", label: "Rings" },
        { src: "/earrings-collection.png", alt: "Earrings Collection", label: "Earrings" }
      ]
    },
    {
      name: "New in",
      href: "/category/new-in",
      submenuItems: [
        "This Week's Arrivals",
        "Spring Collection",
        "Featured Designers",
        "Limited Edition",
        "Pre-Orders"
      ],
      images: [
        { src: "/arcus-bracelet.png", alt: "Arcus Bracelet", label: "Arcus Bracelet" },
        { src: "/span-bracelet.png", alt: "Span Bracelet", label: "Span Bracelet" }
      ]
    },
    {
      name: "About",
      href: "/about/our-story",
      submenuItems: [
        "Our Story",
        "Sustainability",
        "Size Guide",
        "Customer Care",
        "Store Locator"
      ],
      images: [
        { src: "/founders.png", alt: "Company Founders", label: "Read our story" }
      ]
    }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-700 ${isScrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm"
          : "bg-transparent border-b border-transparent"
        }`}
    >
      <div className="flex items-center justify-between h-16 px-6">
        {/* Mobile hamburger button */}
        <button
          className="lg:hidden p-2 mt-0.5 text-nav-foreground hover:text-nav-hover transition-colors duration-200"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-5 relative">
            <span className={`absolute block w-5 h-px bg-current transform transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 top-2.5' : 'top-1.5'
              }`}></span>
            <span className={`absolute block w-5 h-px bg-current transform transition-all duration-300 top-2.5 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
            <span className={`absolute block w-5 h-px bg-current transform transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 top-2.5' : 'top-3.5'
              }`}></span>
          </div>
        </button>

        <div className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <div
              key={item.name}
              className="relative group h-16 flex items-center"
              onMouseEnter={() => setActiveDropdown(item.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={item.href}
                className={`transition-colors duration-500 text-[12px] uppercase tracking-[0.3em] font-medium link-underline ${isScrolled ? "text-nav-foreground hover:text-nav-hover" : "text-white/90 hover:text-white"
                  }`}
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Center logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <Link to="/" className="block">
            <img
              src="/LINEA-1.svg"
              alt="LINEA"
              className={`h-5 w-auto transition-all duration-500 ${isScrolled ? 'brightness-100' : 'brightness-0 invert'}`}
            />
          </Link>
        </div>

        <div className="flex items-center space-x-1">
          <button
            className={`p-2.5 transition-all duration-500 hover:scale-110 active:scale-95 ${isScrolled ? "text-nav-foreground hover:text-primary" : "text-white/80 hover:text-white"
              }`}
            aria-label="Search"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="w-[18px] h-[18px] stroke-[1.5]" />
          </button>
          <button
            className={`hidden lg:block p-2.5 transition-all duration-500 hover:scale-110 active:scale-95 ${isScrolled ? "text-nav-foreground hover:text-primary" : "text-white/80 hover:text-white"
              }`}
            aria-label="Favorites"
            onClick={() => setOffCanvasType('favorites')}
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.5]" />
          </button>
          <button
            className={`p-2.5 transition-all duration-500 relative hover:scale-110 active:scale-95 ${isScrolled ? "text-nav-foreground hover:text-primary" : "text-white/80 hover:text-white"
              }`}
            aria-label="Shopping bag"
            onClick={() => setIsShoppingBagOpen(true)}
          >
            <ShoppingBagIcon className="w-[18px] h-[18px] stroke-[1.5]" />
            {totalItems > 0 && (
              <span className="absolute top-[8px] right-[4px] flex h-4 w-4 items-center justify-center rounded-full bg-black text-[9px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Full width dropdown */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 bg-white border-b border-border z-40 overflow-hidden shadow-2xl"
            onMouseEnter={() => setActiveDropdown(activeDropdown)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="container px-12 py-16">
              <div className="grid grid-cols-12 gap-12">
                {/* Left side - Menu items */}
                <div className="col-span-3">
                  <motion.h4
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-8"
                  >
                    Collections
                  </motion.h4>
                  <ul className="space-y-4">
                    {navItems
                      .find(item => item.name === activeDropdown)
                      ?.submenuItems.map((subItem, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + (index * 0.05) }}
                        >
                          <Link
                            to={activeDropdown === "About" ? `/about/${subItem.toLowerCase().replace(/\s+/g, '-')}` : `/category/${subItem.toLowerCase()}`}
                            className="text-nav-foreground hover:text-nav-hover transition-all duration-300 text-lg font-light block py-1 group flex items-center gap-2"
                          >
                            <span className="group-hover:translate-x-2 transition-transform duration-300">{subItem}</span>
                            <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                          </Link>
                        </motion.li>
                      ))}
                  </ul>
                </div>

                {/* Right side - Images */}
                <div className="col-span-9 flex space-x-8">
                  {navItems
                    .find(item => item.name === activeDropdown)
                    ?.images.map((image, index) => {
                      let linkTo = "/";
                      if (activeDropdown === "Shop") {
                        if (image.label === "Rings") linkTo = "/category/rings";
                        else if (image.label === "Earrings") linkTo = "/category/earrings";
                      } else if (activeDropdown === "New in") {
                        if (image.label === "Arcus Bracelet") linkTo = "/product/arcus-bracelet";
                        else if (image.label === "Span Bracelet") linkTo = "/product/span-bracelet";
                      } else if (activeDropdown === "About") {
                        linkTo = "/about/our-story";
                      }

                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.95, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: 0.2 + (index * 0.1) }}
                          className="flex-1"
                        >
                          <Link to={linkTo} className="group relative block aspect-[4/3] overflow-hidden rounded-sm shadow-premium hover:shadow-premium-hover transition-all duration-500">
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute bottom-6 left-6 text-white transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                              <p className="text-[10px] uppercase tracking-widest font-semibold mb-1">Discover</p>
                              <div className="flex items-center gap-2">
                                <span className="text-xl font-light">{image.label}</span>
                                <ArrowRight size={18} />
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      {isSearchOpen && (
        <div
          className="absolute top-full left-0 right-0 bg-nav border-b border-border z-50"
        >
          <div className="px-6 py-8">
            <div className="max-w-2xl mx-auto">
              {/* Search input */}
              <div className="relative mb-8">
                <div className="flex items-center border-b border-border pb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-nav-foreground mr-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search for jewelry..."
                    className="flex-1 bg-transparent text-nav-foreground placeholder:text-nav-foreground/60 outline-none text-lg"
                    autoFocus
                  />
                </div>
              </div>

              {/* Popular searches */}
              <div>
                <h3 className="text-nav-foreground text-sm font-light mb-4">Popular Searches</h3>
                <div className="flex flex-wrap gap-3">
                  {popularSearches.map((search, index) => (
                    <button
                      key={index}
                      className="text-nav-foreground hover:text-nav-hover text-sm font-light py-2 px-4 border border-border rounded-full transition-colors duration-200 hover:border-nav-hover"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile navigation menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[400px] bg-white z-50 lg:hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 flex justify-between items-center border-b border-border">
                <img src="/LINEA-1.svg" alt="LINEA" className="h-4 w-auto" />
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                  <X size={24} strokeWidth={1} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-10">
                <div className="space-y-10">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + (index * 0.1) }}
                    >
                      <Link
                        to={item.href}
                        className="text-2xl font-light tracking-tight block mb-4"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                      <div className="pl-4 space-y-4 border-l border-border/50">
                        {item.submenuItems.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            to={item.name === "About" ? `/about/${subItem.toLowerCase().replace(/\s+/g, '-')}` : `/category/${subItem.toLowerCase()}`}
                            className="text-muted-foreground hover:text-foreground text-sm font-light block transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subItem}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="p-8 bg-secondary/30 mt-auto">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold mb-6">Support</p>
                <div className="space-y-4">
                  <Link to="/about/customer-care" className="block text-sm font-light">Contact Us</Link>
                  <Link to="/about/size-guide" className="block text-sm font-light">Shipping & Returns</Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Shopping Bag Component */}
      <ShoppingBag
        isOpen={isShoppingBagOpen}
        onClose={() => setIsShoppingBagOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        onViewFavorites={() => {
          setIsShoppingBagOpen(false);
          setOffCanvasType('favorites');
        }}
      />

      {/* Favorites Off-canvas overlay */}
      {offCanvasType === 'favorites' && (
        <div className="fixed inset-0 z-50 h-screen">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 h-screen"
            onClick={() => setOffCanvasType(null)}
          />

          {/* Off-canvas panel */}
          <div className="absolute right-0 top-0 h-screen w-96 bg-background border-l border-border animate-slide-in-right flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-light text-foreground">Your Favorites</h2>
              <button
                onClick={() => setOffCanvasType(null)}
                className="p-2 text-foreground hover:text-muted-foreground transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-muted-foreground text-sm mb-6">
                You haven't added any favorites yet. Browse our collection and click the heart icon to save items you love.
              </p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
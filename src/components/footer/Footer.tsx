import { motion } from "framer-motion";
import { ArrowRight, Instagram, Twitter, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#fcfcfc] text-foreground pt-24 pb-12 px-responsive border-t border-border mt-32">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand & Newsletter - Left side */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <img
                src="/LINEA-1.svg"
                alt="LINEA"
                className="mb-8 h-5 w-auto"
              />
              <p className="text-lg font-light text-muted-foreground leading-relaxed max-w-sm italic">
                Architectural precision meets contemporary minimalism. Handcrafted jewelry for the modern individual.
              </p>
            </div>

            <div className="space-y-6 max-w-sm">
              <p className="text-xs uppercase tracking-[0.3em] font-semibold">Join the Linea Circle</p>
              <div className="relative border-b border-foreground/20 pb-2 group focus-within:border-foreground transition-all duration-300">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-transparent outline-none text-sm font-light placeholder:text-muted-foreground/50"
                />
                <button className="absolute right-0 top-0 text-foreground hover:translate-x-1 transition-transform">
                  <ArrowRight size={18} strokeWidth={1} />
                </button>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                By subscribing, you agree to our Privacy Policy and consent to receive updates about our newest collections.
              </p>
            </div>
          </div>

          {/* Links - Right side */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 pt-4">
            {/* Shop */}
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Shop</h4>
              <ul className="space-y-4">
                <li><a href="/category/new-in" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">New In</a></li>
                <li><a href="/category/rings" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Rings</a></li>
                <li><a href="/category/earrings" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Earrings</a></li>
                <li><a href="/category/bracelets" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Bracelets</a></li>
                <li><a href="/category/necklaces" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Necklaces</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Service</h4>
              <ul className="space-y-4">
                <li><a href="/about/size-guide" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Size Guide</a></li>
                <li><a href="/about/customer-care" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Contact Us</a></li>
                <li><a href="/about/sustainability" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Sustainability</a></li>
                <li><a href="#" className="text-sm font-light hover:text-muted-foreground transition-colors link-underline inline-block pb-0.5">Shipping & Returns</a></li>
              </ul>
            </div>

            {/* Locate */}
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Visit</h4>
              <div className="text-sm font-light text-muted-foreground space-y-2">
                <p>123 Madison Avenue</p>
                <p>New York, NY 10016</p>
                <div className="pt-4 flex gap-4">
                  <button className="text-foreground hover:text-muted-foreground transition-colors"><Instagram size={18} strokeWidth={1.5} /></button>
                  <button className="text-foreground hover:text-muted-foreground transition-colors"><Twitter size={18} strokeWidth={1.5} /></button>
                  <button className="text-foreground hover:text-muted-foreground transition-colors"><Facebook size={18} strokeWidth={1.5} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-8">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">© 2026 LINEA JEWELRY</p>
          </div>
          <div className="flex gap-8">
            <a href="/privacy-policy" className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors font-medium">Privacy</a>
            <a href="/terms-of-service" className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors font-medium">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
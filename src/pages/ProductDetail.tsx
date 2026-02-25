import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import ProductImageGallery from "../components/product/ProductImageGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductDescription from "../components/product/ProductDescription";
import ProductCarousel from "../components/content/ProductCarousel";
import { motion } from "framer-motion";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";

const ProductDetail = () => {
  const { productId } = useParams();

  return (
    <div className="min-h-screen bg-background selection:bg-foreground selection:text-background">
      <Header />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-24 md:pt-40"
      >
        <section className="w-full px-responsive">
          {/* Mobile Breadcrumb */}
          <div className="lg:hidden mb-12">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="text-[10px] uppercase tracking-widest">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="scale-75 opacity-30" />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/category/earrings" className="text-[10px] uppercase tracking-widest">Earrings</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="scale-75 opacity-30" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-[10px] uppercase tracking-widest font-semibold">Pantheon</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <ProductImageGallery />
            </div>

            <div className="lg:col-span-5">
              <ProductInfo />
              <ProductDescription />
            </div>
          </div>
        </section>

        <section className="w-full mt-32 lg:mt-48">
          <div className="mb-12 px-6 md:px-12">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground mb-4">Complete the Look</h2>
            <h3 className="text-3xl md:text-4xl font-light text-foreground">You might also like</h3>
          </div>
          <ProductCarousel />
        </section>
      </motion.main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
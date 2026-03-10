// import Navbar from "@/components/Navbar";
// import Hero from "@/components/Hero";

// export default function Home() {
//   return (
//     <main className="min-h-screen">
//       <Navbar />
//       <Hero />
//     </main>
//   );
// }

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductGrid from "@/components/ProductGrid";
import Banners from "@/components/Banners";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <ProductGrid />
      <Banners />
      <Footer />
      
      {/* Footer can go here */}
      {/* <footer className="bg-black text-white py-20 text-center">
        <p className="text-sm opacity-50">© 2026 Shofy Jewelry. All Rights Reserved.</p>
      </footer> */}
    </main>
  );
}
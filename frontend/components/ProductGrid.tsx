import { ShoppingCart, Eye, Heart } from 'lucide-react';

const products = [
  { id: 1, name: "Diamond Stud Earrings", price: 450, img: "https://images.unsplash.com/photo-1635767791024-3436773a1441?q=80&w=500" },
  { id: 2, name: "Gold Chain Bracelet", price: 290, img: "https://images.unsplash.com/photo-1611085583191-a3b1a308c021?q=80&w=500" },
  { id: 3, name: "Emerald Pendant", price: 890, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=500" },
  { id: 4, name: "Minimalist Silver Ring", price: 120, img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500" },
];

export default function ProductGrid() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-[#f9f9f9]">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="text-gold uppercase tracking-[4px] text-xs font-bold">Selection</span>
          <h2 className="text-4xl font-serif mt-2">Best Seller Products</h2>
        </div>
        <button className="text-sm border-b border-black pb-1 hover:text-gold hover:border-gold transition">View All</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <div key={p.id} className="group relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-white mb-4">
              <img src={p.img} className="w-full h-full object-cover" alt={p.name} />
              
              {/* Hover Actions */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <button className="p-3 bg-white hover:bg-black hover:text-white shadow-md transition"><ShoppingCart size={18}/></button>
                <button className="p-3 bg-white hover:bg-black hover:text-white shadow-md transition"><Eye size={18}/></button>
                <button className="p-3 bg-white hover:bg-black hover:text-white shadow-md transition"><Heart size={18}/></button>
              </div>
            </div>
            <h3 className="text-lg font-medium">{p.name}</h3>
            <p className="text-gold font-semibold">${p.price}.00</p>
          </div>
        ))}
      </div>
    </section>
  );
}
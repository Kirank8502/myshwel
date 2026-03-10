const categories = [
  { name: "Ring & Earring", count: 22, img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400" },
  { name: "Bangles & Bracelets", count: 18, img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400" },
  { name: "Drop Necklaces", count: 15, img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=400" },
  { name: "Diamond Rings", count: 12, img: "https://images.unsplash.com/photo-1603561591411-071c4f723935?q=80&w=400" },
];

export default function Categories() {
  return (
    <section className="py-24 px-6 lg:px-20 bg-white text-black">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {categories.map((cat) => (
          <div key={cat.name} className="group cursor-pointer text-center">
            <div className="relative aspect-square overflow-hidden rounded-full mb-6 border border-gray-100 shadow-sm">
              <img 
                src={cat.img} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt={cat.name} 
              />
            </div>
            <h3 className="font-serif text-xl mb-1">{cat.name}</h3>
            <p className="text-gray-400 text-sm uppercase tracking-widest">{cat.count} Products</p>
          </div>
        ))}
      </div>
    </section>
  );
}
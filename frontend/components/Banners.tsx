export default function Banners() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 h-[500px]">
      <div className="relative overflow-hidden group">
        <div className="absolute inset-0 bg-black/20 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1573408302185-9127b542333c?q=80&w=1000" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
          alt="Collection 1"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white p-12 text-center">
          <span className="uppercase tracking-[3px] text-xs mb-4">Summer Collection</span>
          <h2 className="text-4xl font-serif mb-6">Unique Design & <br/> Fashion Items</h2>
          <button className="underline underline-offset-8 uppercase text-xs tracking-widest font-bold">Shop Now</button>
        </div>
      </div>

      <div className="relative overflow-hidden group bg-gold/10">
        <div className="absolute inset-0 z-20 flex flex-col justify-center p-16">
          <span className="text-gold uppercase tracking-[3px] text-xs mb-4">Trending Now</span>
          <h2 className="text-5xl font-serif mb-6 text-black">Luxury Diamond <br/> Collections</h2>
          <p className="text-gray-600 max-w-sm mb-8">Elevate your style with our hand-crafted sustainable jewelry pieces.</p>
          <button className="w-fit border border-black px-8 py-3 uppercase text-[10px] tracking-widest hover:bg-black hover:text-white transition">Explore More</button>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600" 
          className="absolute right-[-10%] bottom-[-10%] w-2/3 object-contain opacity-40 md:opacity-100" 
          alt="Jewelry"
        />
      </div>
    </section>
  );
}
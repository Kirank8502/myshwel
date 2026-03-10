import { getFooterSettings } from "@/lib/footer-settings";
import { unstable_noStore as noStore } from "next/cache";

export default async function Footer() {
  noStore();
  const data = await getFooterSettings();

  return (
    <footer className="bg-[#111] text-white pt-20 pb-10 px-6 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div>
          <div className="text-2xl font-bold mb-6">Shofy<span className="text-blue-400">.</span></div>
          <p className="text-gray-400 leading-relaxed max-w-xs">{data.description}</p>
        </div>
        
        <div>
          <h4 className="text-lg font-serif mb-6">Contact Us</h4>
          <ul className="text-gray-400 space-y-3">
            <li>Email: {data.email}</li>
            <li>Phone: {data.phone}</li>
            <li>Add: {data.address}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-serif mb-6">Newsletter</h4>
          <div className="flex gap-2">
            <input type="text" placeholder="Your Email" className="bg-transparent border-b border-gray-700 py-2 outline-none w-full" />
            <button className="text-gold uppercase text-xs font-bold tracking-widest">Subscribe</button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 flex justify-between text-[11px] text-gray-500 uppercase tracking-widest">
        <p>{data.copyright}</p>
        <div className="flex gap-6">
          <span>Privacy Policy</span>
          <span>Terms of Use</span>
        </div>
      </div>
    </footer>
  );
}
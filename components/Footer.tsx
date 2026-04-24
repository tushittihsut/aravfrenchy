import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#050505] pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mb-24">
        <div>
          <h3 className="text-white text-xl tracking-[0.2em] uppercase font-light mb-6">
            FRENCHY
          </h3>
          <p className="text-white/50 font-light max-w-xs leading-relaxed">
            Elevating the art of French pastry through modern indulgence and uncompromising craftsmanship.
          </p>
        </div>
        
        <div>
          <h4 className="text-white/90 text-sm tracking-widest uppercase font-light mb-6">Visit Us</h4>
          <address className="text-white/50 font-light not-italic leading-relaxed">
            123 Rue de la Pâtisserie<br />
            75001 Paris, France<br />
            <br />
            Mon - Fri: 7am - 7pm<br />
            Sat - Sun: 8am - 8pm
          </address>
        </div>

        <div>
          <h4 className="text-white/90 text-sm tracking-widest uppercase font-light mb-6">Connect</h4>
          <div className="flex flex-col gap-3">
            <Link href="#" className="text-white/50 hover:text-white transition-colors font-light w-fit">
              Instagram
            </Link>
            <Link href="#" className="text-white/50 hover:text-white transition-colors font-light w-fit">
              Tiktok
            </Link>
            <Link href="#" className="text-white/50 hover:text-white transition-colors font-light w-fit">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-white/30 text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Frenchy Café. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="#" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white/60 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

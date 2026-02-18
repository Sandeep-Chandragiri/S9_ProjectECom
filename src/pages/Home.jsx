import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4 relative z-10">
            <div className="hero-glass p-12 max-w-5xl w-full animate-fade-in">
                {/* Subtle top sheen */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-50"></div>

                <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight text-white drop-shadow-2xl">
                    Premium Shopping <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#FCEE21] to-[#D4AF37]">Redefined</span>
                </h1>

                <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                    Discover premium products with a sleek, luxury shopping experience. <br />
                    <span className="text-[#D4AF37] font-semibold mt-2 block tracking-widest text-sm uppercase">Welcome to XAVION</span>
                </p>

                <div className="flex justify-center gap-6">
                    <Link to="/products" className="btn-primary flex items-center gap-2 py-4 px-10 text-lg group">
                        Discover Collection <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>


        </div>
    );
};

export default Home;

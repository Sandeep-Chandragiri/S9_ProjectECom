import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="w-full py-8 mt-auto border-t border-[#2A2A2A] bg-[#0F0F0F] text-gray-400">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
                <div className="mb-4 md:mb-0">
                    <p>&copy; 2026 XAVION. All rights reserved.</p>
                </div>
                <div className="flex space-x-6">
                    <Link to="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link>
                    <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-[#D4AF37] transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

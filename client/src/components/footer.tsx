import { Hammer } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <Hammer className="text-white h-4 w-4" />
              </div>
              <span className="font-playfair font-semibold text-xl">The Good Carpenters</span>
            </div>
            <p className="text-gray-400 mb-4">From Good Hands to Great Homes</p>
            <p className="text-gray-400 text-sm">Mumbai, Maharashtra</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Interior Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Modular Furniture</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kitchen Renovation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Complete Home Interiors</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Process</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Factory Tour</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>Mumbai, Maharashtra</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>✉️</span>
                <span>info@goodcarpenters.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 The Good Carpenters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

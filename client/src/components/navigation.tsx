import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Hammer } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50" : "bg-white/95 backdrop-blur-md"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Hammer className="text-white h-4 w-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-playfair font-semibold text-xl text-primary">
                The Good Carpenters
              </span>
              <span className="text-xs text-gray-500">Under Maintenance</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("vision")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Our Vision
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection("portfolio")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection("process")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Process
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-full border-0"
              style={{ backgroundColor: '#1f2937', color: 'white' }}
            >
              Book Consultation
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-4 mt-8">
                  <button 
                    onClick={() => scrollToSection("vision")}
                    className="text-left py-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    Our Vision
                  </button>
                  <button 
                    onClick={() => scrollToSection("services")}
                    className="text-left py-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    Services
                  </button>
                  <button 
                    onClick={() => scrollToSection("portfolio")}
                    className="text-left py-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    Portfolio
                  </button>
                  <button 
                    onClick={() => scrollToSection("process")}
                    className="text-left py-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    Process
                  </button>
                  <Button 
                    onClick={() => scrollToSection("contact")}
                    className="bg-gray-900 hover:bg-gray-800 text-white mt-4 border-0"
                    style={{ backgroundColor: '#1f2937', color: 'white' }}
                  >
                    Book Consultation
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}

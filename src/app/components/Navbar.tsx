import { useState } from 'react';
import { Menu, X, Plus } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1565c0] rounded-lg flex items-center justify-center relative overflow-hidden">
              <Plus className="w-7 h-7 text-white absolute" strokeWidth={3} />
            </div>
            <div>
              <h1 className="font-['Cormorant_Garamond'] font-semibold text-2xl text-[#1565c0]">
                Florence Hospital
              </h1>
              <p className="text-xs text-[#64748b]">ENT Specialty Clinic</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-[#1a1a2e] hover:text-[#1565c0] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-[#1a1a2e] hover:text-[#1565c0] transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('doctor')} className="text-[#1a1a2e] hover:text-[#1565c0] transition-colors">
              Doctor
            </button>
            <button onClick={() => scrollToSection('about')} className="text-[#1a1a2e] hover:text-[#1565c0] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[#1a1a2e] hover:text-[#1565c0] transition-colors">
              Contact
            </button>
            <button
              onClick={() => scrollToSection('appointment')}
              className="bg-[#1565c0] text-white px-6 py-2.5 rounded-full hover:bg-[#0d47a1] transition-all hover:shadow-lg"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#1565c0]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-4 animate-in fade-in slide-in-from-top-5 duration-300">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left text-[#1a1a2e] hover:text-[#1565c0] py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left text-[#1a1a2e] hover:text-[#1565c0] py-2">
              Services
            </button>
            <button onClick={() => scrollToSection('doctor')} className="block w-full text-left text-[#1a1a2e] hover:text-[#1565c0] py-2">
              Doctor
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left text-[#1a1a2e] hover:text-[#1565c0] py-2">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-[#1a1a2e] hover:text-[#1565c0] py-2">
              Contact
            </button>
            <button
              onClick={() => scrollToSection('appointment')}
              className="w-full bg-[#1565c0] text-white px-6 py-3 rounded-full hover:bg-[#0d47a1] transition-all"
            >
              Book Appointment
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

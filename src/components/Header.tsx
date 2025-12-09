import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
                {/* Logo */}
                <Link href="/" className="flex flex-col items-center leading-none group">
                    <div className="border-2 border-blue-900 p-1 rounded mb-1">
                        <GraduationCap className="w-6 h-6 text-blue-900 group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="font-bold text-blue-900 text-xs tracking-widest">AURISYS</span>
                    <span className="text-[8px] text-gray-500 tracking-[0.2em] uppercase">ACADEMY</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
                    <Link href="/" className="hover:text-blue-900 transition-colors">Home</Link>
                    <Link href="#courses" className="hover:text-blue-900 transition-colors">Courses</Link>
                    <Link href="#about" className="hover:text-blue-900 transition-colors">About Us</Link>
                    <Link href="#contact" className="hover:text-blue-900 transition-colors">Contact Us</Link>
                </nav>

                <button className="bg-blue-900 text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20">
                    Apply Now
                </button>
            </div>
        </header>
    );
}

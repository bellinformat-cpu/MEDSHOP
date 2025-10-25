import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCartIcon, SearchIcon, SignOutIcon, ChevronDownIcon } from './Icons';
import { User } from '../types';
import { View } from '../App';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigate: (view: View) => void;
  currentUser: User | null;
  onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick, searchQuery, onSearchChange, onNavigate, currentUser, onSignOut }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const handleDropdownNavigate = (view: View) => {
    onNavigate(view);
    setIsDropdownOpen(false);
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 md:px-8 h-20 flex justify-between items-center gap-4">
        <div className="flex items-center gap-6">
            <h1 
              className="text-3xl font-bold text-teal-600 shrink-0 cursor-pointer"
              onClick={() => onNavigate('products')}
            >
              MEDSHOP
            </h1>

            <div className="relative hidden md:block" ref={dropdownRef}>
                <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-1 text-gray-600 hover:text-teal-600 font-semibold transition-colors"
                >
                    Categories
                    <ChevronDownIcon className={`h-5 w-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isDropdownOpen && (
                    <div className="absolute top-full mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                        <a onClick={() => handleDropdownNavigate('products')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">All Products</a>
                        <a onClick={() => handleDropdownNavigate('dresses')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">Dresses</a>
                        <a onClick={() => handleDropdownNavigate('trousers')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">Trousers</a>
                        <a onClick={() => handleDropdownNavigate('shoes')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">Shoes</a>
                        <a onClick={() => handleDropdownNavigate('services')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer border-t">Services</a>
                    </div>
                )}
            </div>
        </div>
        
        <div className="flex-grow max-w-lg relative">
          <input
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
            aria-label="Search products"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <SearchIcon className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          {currentUser && (
            <>
              <span className="text-gray-600 hidden md:block">Hi, {currentUser.email}</span>
              <button 
                onClick={() => onNavigate('admin')}
                className="text-gray-600 hover:text-teal-600 font-semibold transition-colors hidden md:block"
                title="Admin Panel"
              >
                Admin
              </button>
              <button
                onClick={onSignOut}
                className="text-gray-600 hover:text-teal-600 transition-colors"
                aria-label="Sign out"
                title="Sign Out"
              >
                <SignOutIcon className="h-6 w-6" />
              </button>
            </>
          )}
          <button
            onClick={onCartClick}
            className="relative text-gray-600 hover:text-teal-600 transition-colors"
            aria-label="Open cart"
          >
            <ShoppingCartIcon className="h-8 w-8" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
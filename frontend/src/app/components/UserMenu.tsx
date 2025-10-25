'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, User, Bell, LogOut, Heart, GitCompare } from 'lucide-react';
import useAuth from '../hooks/auth/useAuth';
import { motion, AnimatePresence } from 'framer-motion';

const UserMenu = () => {
  const { auth, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!auth.user) {
    return null;
  }

  return (
    <div className="flex items-center gap-4">
      {/* Icons */}
      <Link href="/compare" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
        <GitCompare className="w-6 h-6 text-gray-600" />
      </Link>
      <Link href="/wishlist" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
        <Heart className="w-6 h-6 text-gray-600" />
      </Link>

      {/* User Menu Dropdown */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <User className="w-5 h-5 text-gray-700" />
          <span>حساب کاربری</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg border z-50"
            >
              <div className="p-2">
                <div className="flex items-center gap-3 px-3 py-2 border-b mb-2">
                  <img
                    src={auth.user.profile_image || '/default-avatar.png'}
                    alt="profile"
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => (e.currentTarget.src = '/default-avatar.png')}
                  />
                  <div>
                    <p className="font-semibold text-sm">{auth.user.full_name}</p>
                    <p className="text-xs text-gray-500">{auth.user.phone}</p>
                  </div>
                </div>
                <Link href="/profile" className="flex items-center gap-3 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                  <User size={16} />
                  <span>پروفایل</span>
                </Link>
                <Link href="/notifications" className="flex items-center gap-3 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                  <Bell size={16} />
                  <span>اعلانات</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
                >
                  <LogOut size={16} />
                  <span>خروج از حساب</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default UserMenu;

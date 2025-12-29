'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { companyInfo } from '@/lib/constants';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white shadow-sm border-b"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={companyInfo.logoUrl}
              alt="Creativism Logo"
              width={150}
              height={40}
              className="h-10 w-auto"
              unoptimized
            />
          </div>
          <div className="hidden md:block text-right">
            <p className="text-sm text-gray-600">{companyInfo.tagline}</p>
            <p className="text-xs text-gray-400">{companyInfo.website}</p>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

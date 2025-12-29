'use client';

import { motion } from 'framer-motion';
import { companyInfo } from '@/lib/constants';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-gray-900 text-white mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-lg font-semibold text-primary-400">
            SEO Proposal Generator
          </p>
          <p className="text-sm text-gray-400 mt-1">
            by {companyInfo.name}
          </p>
          <div className="mt-4 flex items-center justify-center gap-6 text-sm text-gray-400">
            <a href={`tel:${companyInfo.phone}`} className="hover:text-white transition-colors">
              {companyInfo.phone}
            </a>
            <span>|</span>
            <a href={`mailto:${companyInfo.email}`} className="hover:text-white transition-colors">
              {companyInfo.email}
            </a>
            <span>|</span>
            <a
              href={companyInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {companyInfo.website.replace('https://', '')}
            </a>
          </div>
          <p className="text-xs text-gray-500 mt-6">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}

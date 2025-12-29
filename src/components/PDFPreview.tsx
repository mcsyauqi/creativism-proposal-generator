'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PDFViewer, usePDF } from '@react-pdf/renderer';
import { Download, Eye, X, RefreshCw, Mail } from 'lucide-react';
import PDFDocument from './PDFDocument';
import { ProposalData } from '@/lib/types';

interface PDFPreviewProps {
  data: ProposalData;
  onClose: () => void;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

function DownloadButton({ data, fileName }: { data: ProposalData; fileName: string }) {
  const [instance, updateInstance] = usePDF({ document: <PDFDocument data={data} /> });

  useEffect(() => {
    updateInstance(<PDFDocument data={data} />);
  }, [data, updateInstance]);

  if (instance.loading) {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-4 py-2 bg-primary-400 text-white rounded-lg cursor-not-allowed"
      >
        <RefreshCw size={18} className="animate-spin" />
        <span className="hidden sm:inline">Preparing...</span>
      </button>
    );
  }

  if (instance.error) {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg cursor-not-allowed"
      >
        <X size={18} />
        <span className="hidden sm:inline">Error</span>
      </button>
    );
  }

  return (
    <a
      href={instance.url || '#'}
      download={fileName}
      className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
    >
      <Download size={18} />
      <span className="hidden sm:inline">Download PDF</span>
    </a>
  );
}

export default function PDFPreview({ data, onClose, onRegenerate, isRegenerating }: PDFPreviewProps) {
  const [isClient, setIsClient] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'download'>('preview');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const fileName = `Proposal_SEO_${data.clientInfo.companyName.replace(/\s+/g, '_')}_${data.clientInfo.proposalDate}.pdf`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Preview Proposal</h2>
            <p className="text-sm text-gray-500">{data.clientInfo.companyName}</p>
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-gray-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'preview'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Eye size={16} className="inline mr-1" />
                Preview
              </button>
            </div>

            {/* Regenerate Button */}
            <button
              onClick={onRegenerate}
              disabled={isRegenerating}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw size={18} className={isRegenerating ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">Regenerate</span>
            </button>

            {/* Download Button */}
            {isClient && <DownloadButton data={data} fileName={fileName} />}

            {/* Email Button (placeholder) */}
            <button
              className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-gray-900 rounded-lg hover:bg-gold-400 transition-colors"
              onClick={() => {
                const mailtoLink = `mailto:${data.clientInfo.email}?subject=Proposal SEO - ${data.clientInfo.companyName}&body=Dear ${data.clientInfo.picName},%0D%0A%0D%0ATerima kasih atas kesempatan untuk berdiskusi mengenai kebutuhan SEO ${data.clientInfo.companyName}.%0D%0A%0D%0ATerlampir proposal SEO yang telah kami siapkan khusus untuk Anda.%0D%0A%0D%0ASilakan hubungi kami jika ada pertanyaan.%0D%0A%0D%0ASalam,%0D%0ACreativism Digital Marketing`;
                window.open(mailtoLink, '_blank');
              }}
            >
              <Mail size={18} />
              <span className="hidden sm:inline">Email</span>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 bg-gray-100 overflow-hidden">
          {isClient ? (
            <PDFViewer
              width="100%"
              height="100%"
              className="border-0"
              showToolbar={true}
            >
              <PDFDocument data={data} />
            </PDFViewer>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <RefreshCw size={48} className="animate-spin text-primary-500 mx-auto mb-4" />
                <p className="text-gray-600">Loading PDF preview...</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 text-center text-sm text-gray-500">
          SEO Proposal Generator by Creativism Digital Marketing
        </div>
      </motion.div>
    </motion.div>
  );
}

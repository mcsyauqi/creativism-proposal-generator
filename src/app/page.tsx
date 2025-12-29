'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { FileText, Sparkles, TrendingUp, Users, Award } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProposalForm from '@/components/ProposalForm';
import PDFPreview from '@/components/PDFPreview';
import { ClientInfo, GeneratedContent, ProposalData } from '@/lib/types';
import { companyInfo } from '@/lib/constants';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [proposalData, setProposalData] = useState<ProposalData | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [lastClientInfo, setLastClientInfo] = useState<ClientInfo | null>(null);

  const generateProposal = async (clientInfo: ClientInfo) => {
    setIsLoading(true);
    setLastClientInfo(clientInfo);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clientInfo),
      });

      if (!response.ok) {
        throw new Error('Failed to generate proposal');
      }

      const generatedContent: GeneratedContent = await response.json();

      setProposalData({
        clientInfo,
        generatedContent,
      });

      setShowPreview(true);
      toast.success('Proposal berhasil di-generate!');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Gagal generate proposal. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (lastClientInfo) {
      setIsLoading(true);
      await generateProposal(lastClientInfo);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
              >
                <Sparkles size={20} className="text-gold-400" />
                <span className="text-sm font-medium">AI-Powered Proposal Generator</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                SEO Proposal Generator
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                Buat proposal SEO profesional dalam hitungan menit dengan bantuan AI.
                Customized untuk setiap klien.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-12">
                {[
                  { icon: Users, value: companyInfo.clients, label: 'Klien' },
                  { icon: FileText, value: companyInfo.projects, label: 'Projects' },
                  { icon: Award, value: companyInfo.rating, label: 'Rating' },
                  { icon: TrendingUp, value: '100%', label: 'Growth' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="text-center"
                  >
                    <stat.icon size={28} className="mx-auto mb-2 text-gold-400" />
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card"
            >
              <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Buat Proposal Baru
                </h2>
                <p className="text-gray-600">
                  Isi informasi klien untuk generate proposal SEO yang dipersonalisasi
                </p>
              </div>

              <ProposalForm onSubmit={generateProposal} isLoading={isLoading} />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Fitur Unggulan
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Generator proposal SEO dengan fitur-fitur canggih untuk hasil yang profesional
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Sparkles,
                  title: 'AI-Generated Content',
                  description:
                    'Konten proposal dibuat oleh AI yang memahami kebutuhan klien dan industri mereka.',
                },
                {
                  icon: FileText,
                  title: 'Professional PDF',
                  description:
                    'Proposal dalam format PDF yang profesional dengan branding Creativism.',
                },
                {
                  icon: TrendingUp,
                  title: 'Custom Strategy',
                  description:
                    'Strategi SEO yang disesuaikan dengan goals dan industri masing-masing klien.',
                },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-500 rounded-2xl mb-4">
                    <feature.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* PDF Preview Modal */}
      <AnimatePresence>
        {showPreview && proposalData && (
          <PDFPreview
            data={proposalData}
            onClose={() => setShowPreview(false)}
            onRegenerate={handleRegenerate}
            isRegenerating={isLoading}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

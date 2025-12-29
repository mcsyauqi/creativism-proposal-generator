'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  User,
  Mail,
  Phone,
  Globe,
  Briefcase,
  Target,
  FileText,
  Calendar,
  Sparkles,
  ChevronRight,
  Check
} from 'lucide-react';
import { ClientInfo, PackageType } from '@/lib/types';
import { industries, goals, packages } from '@/lib/constants';

interface ProposalFormProps {
  onSubmit: (data: ClientInfo) => void;
  isLoading: boolean;
}

export default function ProposalForm({ onSubmit, isLoading }: ProposalFormProps) {
  const [formData, setFormData] = useState<ClientInfo>({
    companyName: '',
    picName: '',
    email: '',
    phone: '',
    website: '',
    industry: '',
    selectedPackage: 'professional',
    goals: [],
    notes: '',
    proposalDate: new Date().toISOString().split('T')[0],
  });

  const [step, setStep] = useState(1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGoalChange = (goalValue: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goalValue)
        ? prev.goals.filter(g => g !== goalValue)
        : [...prev.goals, goalValue],
    }));
  };

  const handlePackageSelect = (pkg: PackageType) => {
    setFormData(prev => ({ ...prev, selectedPackage: pkg }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isStep1Valid = formData.companyName && formData.picName && formData.email && formData.industry;
  const isStep2Valid = formData.goals.length > 0;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: step >= s ? 1 : 0.8 }}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                step >= s
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step > s ? <Check size={20} /> : s}
            </motion.div>
            {s < 3 && (
              <div className={`w-16 h-1 mx-2 ${step > s ? 'bg-primary-500' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Client Info */}
      {step === 1 && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.h2 variants={itemVariants} className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Building2 className="text-primary-500" />
            Informasi Klien
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Perusahaan Klien *
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="PT. Nama Perusahaan"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama PIC *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  name="picName"
                  value={formData.picName}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Nama lengkap"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="email@perusahaan.com"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                No. Telepon
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="+62 812 xxxx xxxx"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Website (Optional)
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="https://website.com"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industri/Niche *
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Pilih industri</option>
                  {industries.map(ind => (
                    <option key={ind.value} value={ind.value}>{ind.label}</option>
                  ))}
                </select>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal Proposal
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="date"
                  name="proposalDate"
                  value={formData.proposalDate}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!isStep1Valid}
              className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Lanjutkan <ChevronRight size={20} />
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Step 2: Goals & Package */}
      {step === 2 && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-6">
              <Target className="text-primary-500" />
              Goals & Objectives
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {goals.map(goal => (
                <motion.label
                  key={goal.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    formData.goals.includes(goal.value)
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.goals.includes(goal.value)}
                    onChange={() => handleGoalChange(goal.value)}
                    className="w-5 h-5 text-primary-500 rounded"
                  />
                  <span className="font-medium">{goal.label}</span>
                </motion.label>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Pilih Paket</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(Object.entries(packages) as [PackageType, typeof packages.starter][]).map(([key, pkg]) => (
                <motion.div
                  key={key}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePackageSelect(key)}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.selectedPackage === key
                      ? 'border-primary-500 bg-primary-50 shadow-lg'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-full mb-3"
                    style={{ backgroundColor: pkg.color }}
                  />
                  <h3 className="font-bold text-lg">{pkg.name}</h3>
                  <p className="text-primary-600 font-semibold mt-1">{pkg.price}</p>
                  <p className="text-sm text-gray-500 mt-1">{pkg.duration}</p>
                  <ul className="mt-4 space-y-1">
                    {pkg.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="text-xs text-gray-600 flex items-start gap-1">
                        <Check size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                    {pkg.features.length > 3 && (
                      <li className="text-xs text-gray-400">
                        +{pkg.features.length - 3} fitur lainnya
                      </li>
                    )}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              disabled={!isStep2Valid}
              className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Lanjutkan <ChevronRight size={20} />
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Step 3: Additional Notes & Generate */}
      {step === 3 && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-6">
              <FileText className="text-primary-500" />
              Catatan Tambahan
            </h2>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Catatan khusus, kebutuhan spesifik, atau informasi tambahan lainnya..."
            />
          </motion.div>

          {formData.selectedPackage === 'custom' && (
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Price (Optional)
              </label>
              <input
                type="text"
                name="customPrice"
                value={formData.customPrice || ''}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Rp XX.XXX.XXX/bulan"
              />
            </motion.div>
          )}

          {/* Summary */}
          <motion.div variants={itemVariants} className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4">Ringkasan Proposal</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Perusahaan:</span>
                <p className="font-medium">{formData.companyName}</p>
              </div>
              <div>
                <span className="text-gray-500">PIC:</span>
                <p className="font-medium">{formData.picName}</p>
              </div>
              <div>
                <span className="text-gray-500">Industri:</span>
                <p className="font-medium">
                  {industries.find(i => i.value === formData.industry)?.label}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Paket:</span>
                <p className="font-medium">{packages[formData.selectedPackage].name}</p>
              </div>
              <div className="md:col-span-2">
                <span className="text-gray-500">Goals:</span>
                <p className="font-medium">
                  {formData.goals.map(g => goals.find(gl => gl.value === g)?.label).join(', ')}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50"
            >
              Kembali
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-gold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles size={20} />
                  </motion.div>
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Proposal
                </>
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </form>
  );
}

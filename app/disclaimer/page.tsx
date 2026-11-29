import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BUSINESS_DETAILS } from '@/src/data/content';

export const metadata: Metadata = {
  title: `Disclaimer & Brand Notice | ${BUSINESS_DETAILS.name} Bangalore`,
  description: `Independent service center disclaimer and brand trademark notices for ${BUSINESS_DETAILS.name} Bangalore.`,
  alternates: {
    canonical: 'https://www.24x7rosupport.in/disclaimer',
  },
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl mb-6 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md">
          <div className="border-b border-slate-100 pb-6 mb-8">
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Disclaimer &amp; Brand Notice
            </h1>
            <p className="text-xs text-slate-400 mt-2">
              Effective Date / Last Updated: August 6, 2026
            </p>
          </div>

          <div className="space-y-8 text-sm text-slate-700 leading-relaxed">
            <div className="space-y-3 bg-blue-50/80 p-4 sm:p-5 rounded-2xl border border-blue-200">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">1. Business Entity Ownership &amp; Relationship Declaration</h2>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                <strong>24x7 RO Support</strong> (website: <span className="font-mono text-sky-800">{BUSINESS_DETAILS.websiteDomain}</span>) is the direct commercial service brand and online doorstep service platform wholly owned, managed, and operated by <strong>AQUA FIX</strong>.
              </p>
              <div className="text-xs text-slate-600 space-y-1 font-medium bg-white/80 p-3 rounded-xl border border-blue-100">
                <p>• <strong>Legal Operating Enterprise:</strong> {BUSINESS_DETAILS.tradeName}</p>
                <p>• <strong>Government Registration:</strong> Ministry of Micro, Small and Medium Enterprises (MSME), Govt. of India</p>
                <p>• <strong>Udyam Registration Number:</strong> <span className="font-mono font-bold text-sky-900">{BUSINESS_DETAILS.udyamNumber}</span></p>
                <p>• <strong>Operating Brand / Domain:</strong> {BUSINESS_DETAILS.name} ({BUSINESS_DETAILS.websiteDomain})</p>
                <p>• <strong>Principal Place of Business:</strong> {BUSINESS_DETAILS.address}</p>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm">
                24x7 RO Support is an independent multi-brand water purifier sales, repair, and doorstep service provider in Bangalore operated by AQUA FIX. We are NOT an official authorized service center, franchise, or direct subsidiary of Kent RO Systems, Eureka Forbes (Aquaguard), Pureit, AO Smith India, LG Electronics, or any other trademark owner unless explicitly stated.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">2. Trademarks &amp; Brand Name Usage</h2>
              <p className="text-slate-600 text-xs sm:text-sm">
                All brand names, product titles, logos, and trademarks (including Kent, Aquaguard, Pureit, AO Smith, LG, Havells) displayed on this website belong to their respective registered trademark owners.
              </p>
              <p className="text-slate-600 text-xs sm:text-sm">
                Reference to these brand names is strictly for identification, compatibility, and descriptive purposes to inform customers about the types of purifiers we service.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">3. Accuracy &amp; Guarantee Disclaimer</h2>
              <p className="text-slate-600 text-xs sm:text-sm">
                While we strive to provide accurate service details and transparent pricing, actual repair costs may depend on individual machine age, TDS levels, electrical conditions, and replacement spare parts required upon physical inspection.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

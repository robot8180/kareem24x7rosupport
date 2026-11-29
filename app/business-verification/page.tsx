import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Building2, Globe, FileCheck2, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { BUSINESS_DETAILS } from '@/src/data/content';

export const metadata: Metadata = {
  title: `Business Operations & Brand Ownership Declaration | ${BUSINESS_DETAILS.tradeName}`,
  description: `Official verification disclosure linking AQUA FIX (MSME Udyam: ${BUSINESS_DETAILS.udyamNumber}) and commercial brand ${BUSINESS_DETAILS.name}.`,
  alternates: {
    canonical: 'https://www.24x7rosupport.in/business-verification',
  },
};

export default function BusinessVerificationPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl mb-6 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md">
          {/* Header */}
          <div className="border-b border-slate-100 pb-6 mb-8">
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold text-emerald-800 mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Official Business Verification &amp; Ownership Declaration
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Business Operations &amp; Relationship Disclosure
            </h1>
            <p className="text-xs text-slate-500 mt-2">
              Published for regulatory transparency, customer trust, and advertiser identity verification (Google Ads Advertiser Verification).
            </p>
          </div>

          <div className="space-y-8 text-sm text-slate-700 leading-relaxed">
            
            {/* Executive Summary Card */}
            <div className="bg-sky-50/70 border border-sky-200/80 rounded-2xl p-5 sm:p-6 space-y-3">
              <h2 className="text-base font-bold text-sky-950 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-sky-600 shrink-0" />
                1. Relationship Between AQUA FIX and 24x7 RO Support
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong>24x7 RO Support</strong> (website: <a href="https://www.24x7rosupport.co.in" target="_blank" rel="noopener" className="font-mono text-sky-700 font-bold underline">https://www.24x7rosupport.co.in</a>) is the commercial consumer-facing trade brand and digital platform <strong>wholly owned, managed, and operated by AQUA FIX</strong>.
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                &ldquo;24x7 RO Support&rdquo; is NOT an external client, third-party contractor, or separate corporate entity. It is the direct operating trade name under which <strong>AQUA FIX</strong> provides doorstep water purifier repair, maintenance, and genuine filter replacement services across Bangalore, Karnataka.
              </p>
            </div>

            {/* Entity Verification Table */}
            <div className="space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                2. Official Government Registration &amp; Enterprise Details
              </h2>
              <div className="overflow-hidden border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-100">
                    <tr className="bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-600 w-1/3">Legal Enterprise Name</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{BUSINESS_DETAILS.tradeName}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-600">Trade / Brand Name</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{BUSINESS_DETAILS.name}</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-600">Official Website Domain</td>
                      <td className="px-4 py-3 font-mono font-bold text-sky-700">{BUSINESS_DETAILS.websiteDomain}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-600">Government Registration</td>
                      <td className="px-4 py-3 font-medium text-slate-800">Ministry of Micro, Small and Medium Enterprises (MSME), Govt. of India</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-600">Udyam Registration Number</td>
                      <td className="px-4 py-3 font-mono font-bold text-amber-700">{BUSINESS_DETAILS.udyamNumber}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-600">Constitution of Business</td>
                      <td className="px-4 py-3 text-slate-800 font-medium">Proprietorship Enterprise</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-600">Principal Place of Business</td>
                      <td className="px-4 py-3 text-slate-800">{BUSINESS_DETAILS.address}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-600">Official Email</td>
                      <td className="px-4 py-3 font-mono text-slate-800">{BUSINESS_DETAILS.email}</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-600">Customer Helpline</td>
                      <td className="px-4 py-3 font-mono font-bold text-slate-800">{BUSINESS_DETAILS.formattedPhone}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Services Provided */}
            <div className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                3. Nature of Business &amp; Services Provided
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                AQUA FIX operates a dedicated team of verified doorstep service technicians in Bengaluru Urban, Karnataka. Through the brand platform 24x7 RO Support, we provide:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700">Doorstep RO Water Purifier diagnosis &amp; mechanical repair</span>
                </div>
                <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700">RO membrane and sediment/carbon filter replacement</span>
                </div>
                <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700">Annual Maintenance Contracts (AMC) with periodic servicing</span>
                </div>
                <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700">Installation and uninstallation during home relocation</span>
                </div>
              </div>
            </div>

            {/* Self-Declaration of Brand Ownership Letter Template */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-sky-600 shrink-0" />
                4. Self-Declaration of Brand &amp; Domain Ownership
              </h2>
              <div className="bg-slate-900 text-slate-100 p-5 sm:p-6 rounded-2xl font-sans text-xs sm:text-sm leading-relaxed border border-slate-800 shadow-inner space-y-3">
                <p className="font-bold text-amber-300 uppercase tracking-wider text-xs border-b border-slate-700 pb-2">
                  Official Statement of Ownership &amp; In-House Advertising Representation
                </p>
                <p>
                  &ldquo;I hereby solemnly affirm and declare that I am the sole proprietor / authorized representative of the enterprise <strong>AQUA FIX</strong>, registered under Udyam Registration Number <strong>{BUSINESS_DETAILS.udyamNumber}</strong> with the Ministry of MSME, Government of India.
                </p>
                <p>
                  I further declare that the website <strong>https://www.24x7rosupport.co.in</strong> and the trade brand name <strong>24x7 RO Support</strong> are directly owned, operated, and funded exclusively by <strong>AQUA FIX</strong>.
                </p>
                <p>
                  AQUA FIX does NOT advertise on behalf of any external client or third party. The Google Ads account (Customer ID: 7716386895) is our direct in-house advertising account to promote our own doorstep RO service operations in Bangalore, India.&rdquo;
                </p>
                <div className="pt-3 border-t border-slate-800 flex flex-wrap justify-between items-center text-xs text-slate-400">
                  <span>Authorized Signatory: <strong>Proprietor, AQUA FIX</strong></span>
                  <span>Registration: <strong>{BUSINESS_DETAILS.udyamNumber}</strong></span>
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div className="border-t border-slate-100 pt-6 mt-8 space-y-2">
              <p className="text-xs text-slate-500 font-medium">
                For questions regarding this declaration or advertiser verification records, please contact:
              </p>
              <p className="text-xs text-slate-700 font-semibold">
                {BUSINESS_DETAILS.tradeName} • Email: <a href={`mailto:${BUSINESS_DETAILS.email}`} className="text-sky-600 hover:underline">{BUSINESS_DETAILS.email}</a> • Phone: <a href={`tel:${BUSINESS_DETAILS.phone}`} className="text-sky-600 hover:underline">{BUSINESS_DETAILS.formattedPhone}</a>
              </p>
              <p className="text-xs text-slate-500">
                Address: {BUSINESS_DETAILS.address}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

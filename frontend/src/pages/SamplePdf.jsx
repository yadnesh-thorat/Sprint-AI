import React from 'react';
import { Link } from 'react-router-dom';
import { Download, FileUp, ArrowRight, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STEPS = [
  {
    num: '1',
    title: 'Download the sample PDF',
    desc: 'Save Acme-Payments-v2-SRS.pdf to your computer using the button below.',
  },
  {
    num: '2',
    title: 'Upload it to SprintX',
    desc: 'Open Upload Specs and drop the PDF—or click Load Sample Directly to skip downloading.',
  },
  {
    num: '3',
    title: 'Explore your sprint board',
    desc: 'Watch SprintX break the spec into epics, stories, role tags, and balanced sprint tasks.',
  },
];

export default function SamplePdf() {
  const { user } = useAuth();

  return (
    <div className={`flex-1 flex flex-col bg-transparent text-[#172B4D] ${user?.isDemo ? 'pb-20' : ''}`}>
      <div className="px-4 sm:px-6 pt-6 pb-4 glass-bar flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-title font-bold text-[#172B4D]">Sample Specification PDF</h1>
          <p className="text-meta text-[#5E6C84] mt-1">
            Download this ready-made SRS document and upload it to see the real SprintX parsing workflow.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <a
            href="/sample-srs.pdf"
            download="Acme-Payments-v2-SRS.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg glass-card text-meta font-semibold text-[#172B4D] hover:text-[#0052CC] transition-colors"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </a>
          <Link
            to="/upload?sample=1"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0052CC] hover:bg-[#0747A6] text-white text-meta font-semibold transition-colors"
          >
            <FileUp size={14} />
            <span>Load Sample in Upload</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* 3-Step Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STEPS.map((step) => (
            <div key={step.num} className="glass-card rounded-xl p-5 flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-[#0052CC] text-white text-meta font-semibold flex items-center justify-center shrink-0">
                {step.num}
              </span>
              <div>
                <h2 className="text-body font-semibold text-[#172B4D]">{step.title}</h2>
                <p className="text-meta text-[#5E6C84] mt-1 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Inline PDF Preview */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-white/70 border-b border-slate-200/70 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-meta font-semibold text-[#172B4D]">
              <FileText size={14} className="text-[#0052CC]" />
              <span>Acme-Payments-v2-SRS.pdf</span>
            </div>
            <a
              href="/sample-srs.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-meta font-semibold text-[#0052CC] hover:underline"
            >
              Open in new tab
            </a>
          </div>
          <iframe
            src="/sample-srs.pdf"
            title="Sample SRS PDF Preview"
            className="w-full h-[540px] bg-white"
          />
        </div>
      </div>
    </div>
  );
}

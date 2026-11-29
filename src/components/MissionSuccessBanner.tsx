import { motion } from 'motion/react';
import { Award, ArrowRight, CheckCircle2 } from 'lucide-react';

interface MissionSuccessBannerProps {
  message: string;
  subtext?: string;
  nextLabel?: string;
  onNext?: () => void;
  onHome: () => void;
}

export function MissionSuccessBanner({
  message,
  subtext,
  nextLabel,
  onNext,
  onHome,
}: MissionSuccessBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="bg-emerald-50 border border-emerald-200 rounded-xl p-6"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 mb-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Misi Selesai</span>
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900">
              {message}
            </h3>
            {subtext && (
              <p className="text-sm text-slate-700 mt-1">{subtext}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onHome}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
          >
            Kembali ke Beranda
          </button>
          {onNext && nextLabel && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>{nextLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

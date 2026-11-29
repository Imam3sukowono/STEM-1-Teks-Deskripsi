import { ASSETS } from '../data/mpiData';
import { ResilientImage } from './ResilientImage';

interface MascotGuideProps {
  title?: string;
  message: string;
}

export function MascotGuide({
  title = 'Pemandu Petualangan · Raka',
  message,
}: MascotGuideProps) {
  return (
    <div className="flex items-start gap-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-sky-50">
        <ResilientImage
          src={ASSETS.mascot}
          alt="Karakter siswa petualang Raka memegang kaca pembesar dan buku catatan"
          className="w-full h-full object-cover"
          fallbackTitle="Raka"
        />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-sky-700 mb-1">{title}</p>
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">{message}</p>
      </div>
    </div>
  );
}

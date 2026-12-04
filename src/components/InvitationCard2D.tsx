import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, ImageOff, MapPin } from 'lucide-react';

export type CardSide = 'front' | 'back';

interface InvitationCard2DProps {
  side: CardSide;
  onToggleSide: () => void;
}

const DRESSCODE = [
  { name: 'Kem', hex: '#f3e7dc' },
  { name: 'Đen', hex: '#111827' },
  { name: 'Xanh dương', hex: '#2b63d9' },
  { name: 'Cam FPT', hex: '#f97316' },
  { name: 'Xanh lá', hex: '#3d9943' },
  { name: 'Hồng', hex: '#f48fb1' },
];

export function InvitationCard2D({ side, onToggleSide }: InvitationCard2DProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="flex h-full w-full items-center justify-center"
      style={{ perspective: '1600px' }}
    >
      <motion.div
        onClick={onToggleSide}
        animate={{ rotateY: side === 'back' ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative aspect-video w-full max-w-[min(92vw,960px)] max-h-full cursor-pointer rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleSide();
          }
        }}
        aria-label={side === 'front' ? 'Nhấn để lật xem mặt sau thông tin' : 'Nhấn để lật xem mặt trước Lời ngỏ'}
      >
        {/* Front Face: /assets/aistudio/image_347db885.png */}
        <div
          className="absolute inset-0 overflow-hidden rounded-xl border-2 bg-[#132c37]"
          style={{
            backfaceVisibility: 'hidden',
            borderColor: 'rgba(216, 171, 84, 0.58)',
          }}
        >
          {!imgError ? (
            <img
              src="/assets/aistudio/image_347db885.png"
              alt="Thiệp Lời Ngỏ tập thể lớp 9A2 gửi quý thầy cô"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="block h-full w-full object-contain bg-[#132c37]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <ImageOff className="h-9 w-9 text-[#d8ab54]" />
              <p className="font-display text-3xl font-semibold text-[#f4f1ea]">Lời Ngỏ — Lớp 9A2</p>
              <p className="max-w-md text-sm text-[#c6d6dc]">
                Kính mời quý thầy cô nhấn vào tấm thiệp để xem thông tin chi tiết.
              </p>
            </div>
          )}
        </div>

        {/* Back Face: Event Information */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border-2 bg-[#f5f1e8] p-5 text-[#162c36] sm:p-10"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderColor: '#b8862d',
          }}
        >
          <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#b8862d]/40" />

          <div className="relative text-center">
            <p className="text-[11px] font-semibold tracking-wider text-[#1e4b5c] sm:text-xs">
              TẬP THỂ LỚP 9A2 · FPT SCHOOL BẮC GIANG
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#9c6814] sm:text-4xl">
              Trân Trọng Kính Mời Quý Thầy Cô
            </h2>
            <p className="mt-1 text-xs text-[#3c4e57] sm:text-sm">
              Đến dự buổi chụp ảnh kỉ yếu niên khóa 2022 – 2026
            </p>
          </div>

          <div className="relative mx-auto grid w-full max-w-2xl grid-cols-2 gap-4 border-y border-[#b8862d]/25 py-3 sm:py-5">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7c5310] sm:text-xs">
                <Calendar className="h-3.5 w-3.5 text-[#f97316]" />
                <span>THỜI GIAN</span>
              </div>
              <div className="font-display mt-1 text-lg font-bold text-[#162c36] tabular-nums sm:text-2xl">
                Chủ Nhật · 06/12/2026
              </div>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7c5310] sm:text-xs">
                <MapPin className="h-3.5 w-3.5 text-[#f97316]" />
                <span>ĐỊA ĐIỂM</span>
              </div>
              <div className="font-display mt-1 text-lg font-bold text-[#162c36] sm:text-2xl">
                FPT School Bắc Giang
              </div>
            </div>
          </div>

          <div className="relative text-center">
            <p className="text-[11px] font-semibold text-[#7c5310] sm:text-xs">DRESSCODE GỢI Ý</p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {DRESSCODE.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5 text-[11px] font-medium text-[#2d3b42] sm:text-xs">
                  <span
                    className="h-4 w-4 rounded-full border border-black/20 sm:h-5 sm:w-5"
                    style={{ backgroundColor: item.hex }}
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
            <p className="font-display mt-3 text-sm italic text-[#475b66] sm:text-base">
              Sự hiện diện của thầy cô là niềm vinh hạnh lớn nhất của chúng con.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

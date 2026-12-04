import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Envelope2D } from './components/Envelope2D';
import { RiverSequence2D } from './components/RiverSequence2D';
import { InvitationCard2D, type CardSide } from './components/InvitationCard2D';

type Stage = 'closed' | 'opening' | 'river' | 'card';

export default function App() {
  const [stage, setStage] = useState<Stage>('closed');
  const [side, setSide] = useState<CardSide>('front');

  useEffect(() => {
    if (stage !== 'opening') return;
    const timer = window.setTimeout(() => {
      setStage('river');
    }, 650);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setSide('front');
    setStage('opening');
  };

  const handleReplay = () => {
    setSide('front');
    setStage('closed');
  };

  return (
    <main className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#070e14] select-none">
      {(stage === 'closed' || stage === 'opening') && (
        <div className="flex h-full w-full items-center justify-center p-4">
          <Envelope2D opening={stage === 'opening'} onOpen={handleOpen} />
        </div>
      )}

      {stage === 'river' && <RiverSequence2D onComplete={() => setStage('card')} />}

      {stage === 'card' && (
        <>
          <div className="flex h-full w-full items-center justify-center p-4 sm:p-8">
            <InvitationCard2D
              side={side}
              onToggleSide={() => setSide((prev) => (prev === 'front' ? 'back' : 'front'))}
            />
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="fixed right-4 bottom-4 z-10 flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#09131b]/90 px-3 py-2 text-xs font-medium text-[#d8e5ea] transition-colors hover:bg-[#163140] hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400"
            aria-label="Xem lại từ phong thư"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#d8ab54]" />
            <span>Xem lại</span>
          </button>
        </>
      )}
    </main>
  );
}

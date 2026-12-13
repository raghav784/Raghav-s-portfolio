import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { AmbientSoundscape } from '../utils/ambientAudio';

export function AudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [expanded, setExpanded] = useState(false);

  const soundscapeRef = useRef<AmbientSoundscape | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const customUrl = portfolioConfig.audio.customTrackUrl;

  useEffect(() => {
    if (customUrl) {
      const audio = new Audio(customUrl);
      audio.loop = true;
      audio.volume = volume;
      htmlAudioRef.current = audio;
      return () => {
        audio.pause();
        htmlAudioRef.current = null;
      };
    }

    const engine = new AmbientSoundscape();
    soundscapeRef.current = engine;
    return () => {
      engine.dispose();
      soundscapeRef.current = null;
    };
  }, [customUrl]);

  useEffect(() => {
    const effectiveVolume = muted ? 0 : volume;
    if (htmlAudioRef.current) {
      htmlAudioRef.current.volume = effectiveVolume;
    }
    if (soundscapeRef.current) {
      soundscapeRef.current.setVolume(effectiveVolume);
    }
  }, [volume, muted]);

  const togglePlayback = async () => {
    if (customUrl && htmlAudioRef.current) {
      if (playing) {
        htmlAudioRef.current.pause();
        setPlaying(false);
      } else {
        await htmlAudioRef.current.play();
        setPlaying(true);
      }
      return;
    }

    if (!soundscapeRef.current) return;
    if (playing) {
      soundscapeRef.current.stop();
      setPlaying(false);
    } else {
      await soundscapeRef.current.start();
      soundscapeRef.current.setVolume(muted ? 0 : volume);
      setPlaying(true);
    }
  };

  return (
    <div
      className="fixed bottom-6 left-6 z-40"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-white/12 bg-[#12151C]/90 px-3 py-2 shadow-lg shadow-black/40 backdrop-blur-xl transition-colors hover:border-white/20">
        {/* Play / Pause Button */}
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? 'Pause background music' : 'Play background music'}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8EF7] ${
            playing
              ? 'bg-[#4F8EF7] text-white'
              : 'bg-white/10 text-[#E2E6ED] hover:bg-white/15'
          }`}
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5" />
          )}
        </button>

        {/* Minimal Equalizer & Label */}
        <button
          type="button"
          onClick={togglePlayback}
          className="flex items-center gap-2.5 pr-1 text-left focus:outline-none"
        >
          <span aria-hidden="true" className="flex h-3.5 items-end gap-[2px]">
            {[0.45, 0.9, 0.65, 0.8].map((heightRatio, idx) => (
              <motion.span
                key={idx}
                className={`w-[2px] rounded-full ${
                  playing && !muted ? 'bg-[#4F8EF7]' : 'bg-[#6E7685]'
                }`}
                animate={
                  playing && !muted
                    ? {
                        height: [
                          `${Math.round(heightRatio * 14)}px`,
                          `${Math.round(((idx % 2 === 0 ? 0.35 : 1) * 14))}px`,
                          `${Math.round(heightRatio * 14)}px`,
                        ],
                      }
                    : { height: '4px' }
                }
                transition={
                  playing && !muted
                    ? {
                        duration: 0.9 + idx * 0.18,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                    : { duration: 0.2 }
                }
              />
            ))}
          </span>

          <span className="flex flex-col">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#E2E6ED] uppercase">
              {playing ? 'Sound · On' : 'Ambient Audio'}
            </span>
            <span className="hidden text-[10px] text-[#8B93A1] sm:block">
              {portfolioConfig.audio.trackTitle}
            </span>
          </span>
        </button>

        {/* Expandable Volume & Mute Controls */}
        <AnimatePresence>
          {(expanded || playing) && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 overflow-hidden border-l border-white/10 pl-2.5"
            >
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute background music' : 'Mute background music'}
                className="text-[#9DA3AE] transition-colors hover:text-white focus:outline-none"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={muted ? 0 : volume}
                aria-label="Background music volume"
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setVolume(val);
                  if (val > 0 && muted) setMuted(false);
                }}
                className="hidden h-1 w-14 cursor-pointer accent-[#4F8EF7] sm:block"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Zap, Heart, ListMusic, Volume1, VolumeX, X, MoveHorizontal as MoreHorizontal, Clock, TrendingUp, Target, CircleCheck as CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Subject } from '../types';

interface NowPlayingPanelProps {
  currentSubject: Subject | null;
  progress: number;
  timeElapsed: string;
  totalTime?: string;
  onToggleFocus: () => void;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  isVisible: boolean;
  onClose: () => void;
}

export default function NowPlayingPanel({
  currentSubject,
  progress,
  timeElapsed,
  totalTime = '90:00',
  onToggleFocus,
  isPlaying = false,
  onTogglePlay,
  isVisible,
  onClose
}: NowPlayingPanelProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [isHoveringProgress, setIsHoveringProgress] = useState(false);

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 50 ? Volume1 : Volume2;

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newVolume = Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)));
    setVolume(newVolume);
    if (isMuted) setIsMuted(false);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Seek functionality
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed right-0 top-0 bottom-0 w-full md:w-[400px] bg-[#121212] border-l border-white/5 z-50 flex flex-col overflow-hidden shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Now Playing</h3>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide p-6 space-y-8">
        {/* Album Art / Subject Image */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src={currentSubject?.image || `https://picsum.photos/seed/${currentSubject?.name || 'default'}/600/600`}
            alt={currentSubject?.name || 'Select a Subject'}
            className={cn(
              "w-full h-full object-cover transition-all duration-700",
              isPlaying ? "scale-105 opacity-90" : "scale-100 opacity-60 grayscale"
            )}
            referrerPolicy="no-referrer"
          />
          <div className={cn(
            "absolute inset-0 transition-all duration-700",
            currentSubject?.gradient || "bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent"
          )} />

          {/* Playback Status Overlay */}
          {isPlaying && (
            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full">
              <div className="flex gap-0.5 h-3 items-end">
                <motion.span animate={{ height: [4, 12, 8, 12, 4] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-0.5 bg-[#1DB954]" />
                <motion.span animate={{ height: [12, 4, 12, 8, 12] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-0.5 bg-[#1DB954]" />
                <motion.span animate={{ height: [8, 12, 4, 12, 8] }} transition={{ repeat: Infinity, duration: 0.7 }} className="w-0.5 bg-[#1DB954]" />
              </div>
              <span className="text-xs font-bold text-white">Focusing</span>
            </div>
          )}
        </motion.div>

        {/* Subject Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold mb-1 truncate">
                {currentSubject?.name || 'Select a Subject'}
              </h2>
              <p className="text-sm text-gray-400">
                {isPlaying ? 'Deep Focus Session' : 'Paused'} • {currentSubject?.topics.length || 0} Topics
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={cn(
                  "p-2 rounded-full transition-all hover:scale-110",
                  isLiked ? "text-[#1DB954]" : "text-gray-400 hover:text-white"
                )}
              >
                <Heart className={cn("w-6 h-6", isLiked && "fill-current")} />
              </button>
              <button className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all">
                <MoreHorizontal className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Subject Stats */}
          {currentSubject && (
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <div className="text-xl font-bold text-[#1DB954]">{Math.round(currentSubject.readiness)}%</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Readiness</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <div className="text-xl font-bold text-yellow-500">{currentSubject.score}%</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Score</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <div className="text-xl font-bold text-red-500">{currentSubject.weakCount}</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Weak Areas</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-2"
        >
          <div
            className="h-2 bg-white/10 rounded-full group cursor-pointer relative"
            onMouseEnter={() => setIsHoveringProgress(true)}
            onMouseLeave={() => setIsHoveringProgress(false)}
            onClick={handleProgressClick}
          >
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300 relative",
                isHoveringProgress ? "bg-[#1DB954]" : "bg-white"
              )}
              style={{ width: `${progress}%` }}
            />
            {isHoveringProgress && (
              <motion.div
                layoutId="progress-thumb-panel"
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-xl border border-gray-300 z-10"
                style={{ left: `calc(${progress}% - 8px)` }}
              />
            )}
          </div>
          <div className="flex justify-between text-xs text-gray-400 tabular-nums font-medium">
            <span>{timeElapsed}</span>
            <span>{totalTime}</span>
          </div>
        </motion.div>

        {/* Playback Controls */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center gap-6">
            <button className="text-gray-400 hover:text-white transition-colors">
              <Shuffle className="w-5 h-5" />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <SkipBack className="w-6 h-6 fill-current" />
            </button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onTogglePlay}
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 text-black fill-current" />
              ) : (
                <Play className="w-7 h-7 text-black fill-current ml-1" />
              )}
            </motion.button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <SkipForward className="w-6 h-6 fill-current" />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <Repeat className="w-5 h-5" />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMuted(!isMuted)}>
              <VolumeIcon className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
            </button>
            <div
              className="flex-1 h-1 bg-white/10 rounded-full group/bar cursor-pointer relative"
              onClick={handleVolumeClick}
            >
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  isMuted ? "bg-gray-600" : "bg-white group-hover/bar:bg-[#1DB954]"
                )}
                style={{ width: isMuted ? '0%' : `${volume}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <button
            onClick={onToggleFocus}
            className="w-full py-3 bg-[#1DB954] text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all"
          >
            <Zap className="w-5 h-5 fill-current" />
            Full Screen Focus Mode
          </button>
          <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
            <ListMusic className="w-5 h-5" />
            View Queue
          </button>
        </motion.div>

        {/* Topics List */}
        {currentSubject && currentSubject.topics.length > 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-3"
          >
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500">Topics</h4>
            <div className="space-y-2">
              {currentSubject.topics.slice(0, 5).map((topic, index) => (
                <div
                  key={topic.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={topic.image || `https://picsum.photos/seed/${topic.id}/100/100`}
                      alt={topic.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{topic.title}</p>
                    <p className="text-xs text-gray-500">Mastery: {topic.mastery}%</p>
                  </div>
                  {topic.mastery >= 80 ? (
                    <CheckCircle2 className="w-5 h-5 text-[#1DB954] shrink-0" />
                  ) : topic.mastery >= 50 ? (
                    <TrendingUp className="w-5 h-5 text-yellow-500 shrink-0" />
                  ) : (
                    <Target className="w-5 h-5 text-red-500 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

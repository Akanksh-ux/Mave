import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Play, Pause, Tv, Volume2, VolumeX, RefreshCw } from 'lucide-react';
import { Card } from '../ui/Card';

export const LiveAmbientStream: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentFeed, setCurrentFeed] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const feeds = [
    { name: 'Svalbard Arctic Cam', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
    { name: 'Cozy Fireplace Lofi', url: 'https://playertest.longtailvideo.com/adaptive/oceans/oceans.m3u8' },
  ];

  useEffect(() => {
    let hls: Hls | null = null;
    const video = videoRef.current;
    if (!video) return;

    setIsLoaded(false);

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
      });
      hls.loadSource(feeds[currentFeed].url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoaded(true);
        if (isPlaying) {
          video.play().catch(err => console.log('HLS play blocked', err));
        }
      });

      hls.on(Hls.Events.ERROR, function (_, data) {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls?.recoverMediaError();
              break;
            default:
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = feeds[currentFeed].url;
      video.addEventListener('loadedmetadata', () => {
        setIsLoaded(true);
        if (isPlaying) {
          video.play().catch(err => console.log('Native HLS play blocked', err));
        }
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [currentFeed]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log('Play failed', err));
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const switchFeed = () => {
    setCurrentFeed((prev) => (prev + 1) % feeds.length);
  };

  return (
    <Card className="h-[210px] p-0 overflow-hidden relative border-neutral-850 group-hover:border-neutral-700/60 shadow-lg">
      {/* Video element */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover filter brightness-[0.4] transition-all duration-500 scale-102"
        playsInline
        muted={isMuted}
        loop
      />

      {/* Control Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/80 via-transparent to-black/30">
        {/* Top bar info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tv className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-semibold text-neutral-200 tracking-wide uppercase">
              Ambient Monitor
            </span>
          </div>
          <span className="text-[10px] text-neutral-400 bg-neutral-950/80 px-2 py-0.5 rounded border border-neutral-800 flex items-center gap-1.5 font-mono select-none">
            <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-ping" />
            LIVE
          </span>
        </div>

        {/* Middle text (Feed name) */}
        <div className="py-2">
          <div className="text-[10px] text-sky-300 font-semibold uppercase tracking-widest font-sans">
            Feed {currentFeed + 1}
          </div>
          <div className="text-sm font-heading font-medium text-neutral-200 truncate">
            {feeds[currentFeed].name}
          </div>
        </div>

        {/* Bottom controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="p-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800 hover:bg-neutral-800 text-white cursor-pointer active:scale-95 transition-all"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>

            <button
              onClick={toggleMute}
              className="p-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800 hover:bg-neutral-800 text-white cursor-pointer active:scale-95 transition-all"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>

          <button
            onClick={switchFeed}
            className="flex items-center gap-1 text-[10px] text-neutral-300 bg-neutral-900/80 border border-neutral-800 hover:bg-neutral-800 px-2 py-1.5 rounded-lg transition-all active:scale-95 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Switch Monitor</span>
          </button>
        </div>
      </div>
      
      {/* Loading Cover */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center gap-2">
          <div className="w-5 h-5 rounded-full border border-neutral-800 border-t-sky-400 animate-spin" />
          <span className="text-[10px] text-neutral-500 font-mono tracking-wider">CONNECTING FEED...</span>
        </div>
      )}
    </Card>
  );
};

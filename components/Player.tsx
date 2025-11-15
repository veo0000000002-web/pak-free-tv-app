import React, { useEffect, useRef } from 'react';
import type { Channel } from '../types';

declare global {
  interface Window {
    Hls: any;
  }
}

interface PlayerProps {
  channel: Channel;
  onBack: () => void;
}

const BackIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);


const Player: React.FC<PlayerProps> = ({ channel, onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { streamUrl } = channel;

  const isHlsStream = streamUrl.includes('.m3u8');

  useEffect(() => {
    if (!isHlsStream) return;

    const video = videoRef.current;
    if (!video) return;

    let hls: any;

    if (window.Hls && window.Hls.isSupported()) {
      hls = new window.Hls();
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(error => console.error("Autoplay was prevented: ", error));
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (e.g., Safari)
      video.src = streamUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(error => console.error("Autoplay was prevented: ", error));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [streamUrl, isHlsStream]);

  return (
    <div className="h-screen w-screen flex flex-col bg-black">
      <header className="p-3 bg-black/30 flex items-center justify-between shadow-md z-10">
        <button
          onClick={onBack}
          className="flex items-center bg-gray-700/50 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 backdrop-blur-sm border border-gray-600/50"
          aria-label="Go back to channel guide"
        >
          <BackIcon />
          Channels
        </button>
        <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-sm font-semibold text-red-400">LIVE</span>
            </div>
            <h1 className="text-xl font-bold">{channel.name}</h1>
            <img src={channel.logo} alt={channel.name} className="h-8 object-contain" />
        </div>
      </header>
      <main className="flex-grow w-full h-full bg-black">
        {isHlsStream ? (
          <video
            ref={videoRef}
            className="w-full h-full"
            controls
            autoPlay
            playsInline
          />
        ) : (
           <iframe
            src={channel.streamUrl}
            title={channel.name}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </main>
    </div>
  );
};

export default Player;
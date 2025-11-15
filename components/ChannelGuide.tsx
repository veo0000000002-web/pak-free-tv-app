import React from 'react';
import type { Channel } from '../types';

interface ChannelGuideProps {
  channels: Channel[];
  onSelectChannel: (channel: Channel) => void;
}

const PlayIcon: React.FC = () => (
    <svg className="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);


const ChannelGuide: React.FC<ChannelGuideProps> = ({ channels, onSelectChannel }) => {
  return (
    <>
      <header className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Live Channels</h1>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Experience seamless streaming. Choose a channel to begin.</p>
      </header>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
        {channels.map((channel) => (
          <div
            key={channel.id}
            onClick={() => onSelectChannel(channel)}
            className="group relative bg-gray-800 rounded-lg shadow-lg cursor-pointer aspect-video overflow-hidden transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && onSelectChannel(channel)}
          >
            {/* Blurred Background Logo */}
            <img
              src={channel.logo}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover filter blur-lg scale-125 brightness-50 transition-all duration-300"
            />
            {/* Crisp Centered Logo */}
            <div className="relative w-full h-full flex items-center justify-center p-4">
               <img
                src={channel.logo}
                alt={`${channel.name} Logo`}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
             {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                <PlayIcon />
                <span className="text-white text-lg font-semibold mt-2">Watch Now</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ChannelGuide;
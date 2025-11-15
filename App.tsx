import React, { useState, useEffect } from 'react';
import type { Channel } from './types';
import ChannelGuide from './components/ChannelGuide';
import Player from './components/Player';
import Header from './components/Header';
import Footer from './components/Footer';

// Channel data
const channels: Channel[] = [
  {
    id: 'ary-news',
    name: 'ARY News',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/ab/ARY_News_logo.svg/1200px-ARY_News_logo.svg.png',
    streamUrl: 'https://cdn24lhr.tamashaweb.com:8087/jazzauth/ARYnews-abr/live/vsat-arynews-H/chunks.m3u8?nimblesessionid=58576437&wmsAuthSign=c2VydmVyX3RpbWU9MTEvMTUvMjAyNSA2OjM0OjIyIFBNJmhhc2hfdmFsdWU9RnF2UTdsNkZ6NWZjR3hvWFpMSTVZQT09JnZhbGlkbWludXRlcz02MA%3D%3D'
  },
  {
    id: 'samaa-news',
    name: 'Samaa News',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjiXwBvEv4fkfLuu3ESolIpkBtaz38aC9Wvw&s',
    streamUrl: 'https://cdn02khi.tamashaweb.com:8087/jazzauth/samaaTV-abr/playlist.m3u8?wmsAuthSign=c2VydmVyX3RpbWU9MTEvMTUvMjAyNSA2OjQyOjM2IFBNJmhhc2hfdmFsdWU9amhGT1pSdnRxMVNpN2ZyYWZVRW9ZUT09JnZhbGlkbWludXRlcz02MA%3D%3D'
  }
];

const App: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [view, setView] = useState<'guide' | 'player'>('guide');
  const [isFading, setIsFading] = useState(false);

  const handleSelectChannel = (channel: Channel) => {
    setIsFading(true);
    setTimeout(() => {
      setSelectedChannel(channel);
      setView('player');
      setIsFading(false);
    }, 300);
  };

  const handleBack = () => {
    setIsFading(true);
    setTimeout(() => {
      setSelectedChannel(null);
      setView('guide');
      setIsFading(false);
    }, 300);
  };

  return (
    <div className={`min-h-screen text-white transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'} flex flex-col`}>
      {view === 'player' && selectedChannel ? (
        <Player channel={selectedChannel} onBack={handleBack} />
      ) : (
        <>
          <Header />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
             <ChannelGuide channels={channels} onSelectChannel={handleSelectChannel} />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
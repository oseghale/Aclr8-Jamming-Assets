import { useState, useEffect } from "react";
import { SearchBar } from "@/components/SearchBar";
import { SearchResults } from "@/components/SearchResults";
import { Playlist } from "@/components/Playlist";
import { useJammming } from "@/hooks/use-jammming";
import { Disc3, Settings } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const {
    searchResults,
    playlistTracks,
    playlistName,
    setPlaylistName,
    isSearching,
    isSaving,
    search,
    addTrack,
    removeTrack,
    savePlaylist
  } = useJammming();

  const [isConfigured, setIsConfigured] = useState(true);

  // Check if client ID is configured on mount
  useEffect(() => {
    if (!import.meta.env.VITE_SPOTIFY_CLIENT_ID) {
      setIsConfigured(false);
    }
  }, []);

  if (!isConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="glass-panel p-8 rounded-3xl max-w-lg w-full text-center border-t-4 border-t-primary">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Settings className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-display mb-4">Setup Required</h2>
          <p className="text-muted-foreground mb-6 text-left">
            To use Jammming, you need to configure your Spotify API credentials. 
          </p>
          <ol className="text-left text-sm text-muted-foreground space-y-4 mb-8 bg-card/50 p-6 rounded-xl">
            <li className="flex gap-3">
              <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">1</span>
              <span>Go to the <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noreferrer" className="text-primary hover:underline">Spotify Developer Dashboard</a> and create an app.</span>
            </li>
            <li className="flex gap-3">
              <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">2</span>
              <span>Add <code>{typeof window !== 'undefined' ? window.location.origin : ''}</code> to the Redirect URIs in your Spotify App settings.</span>
            </li>
            <li className="flex gap-3">
              <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold">3</span>
              <span>Add a Replit Secret named <code>VITE_SPOTIFY_CLIENT_ID</code> with your Client ID.</span>
            </li>
          </ol>
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors"
          >
            I've added the secret
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background relative pb-20">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] pointer-events-none" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 relative z-10 flex flex-col h-screen">
        
        {/* Header */}
        <header className="flex flex-col items-center justify-center mb-12 shrink-0">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <Disc3 className="w-10 h-10 text-primary animate-[spin_10s_linear_infinite]" />
            <h1 className="text-4xl md:text-5xl font-extrabold font-display tracking-tighter">
              Ja<span className="text-primary">mmm</span>ing
            </h1>
          </motion.div>
          
          <SearchBar onSearch={search} isSearching={isSearching} />
        </header>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 flex-1 min-h-0">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-1 min-h-[400px] flex flex-col"
          >
            <SearchResults 
              searchResults={searchResults} 
              onAdd={addTrack} 
            />
          </motion.div>
          
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex-1 min-h-[400px] flex flex-col"
          >
            <Playlist 
              playlistName={playlistName}
              playlistTracks={playlistTracks}
              onNameChange={setPlaylistName}
              onRemove={removeTrack}
              onSave={savePlaylist}
              isSaving={isSaving}
            />
          </motion.div>
        </div>
      </main>
    </div>
  );
}

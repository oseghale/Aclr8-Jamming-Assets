import { SpotifyTrack } from "@/lib/spotify";
import { TrackList } from "./TrackList";
import { PenLine, Save, Loader2 } from "lucide-react";

interface PlaylistProps {
  playlistName: string;
  playlistTracks: SpotifyTrack[];
  onNameChange: (name: string) => void;
  onRemove: (track: SpotifyTrack) => void;
  onSave: () => void;
  isSaving: boolean;
}

export function Playlist({ 
  playlistName, 
  playlistTracks, 
  onNameChange, 
  onRemove, 
  onSave,
  isSaving
}: PlaylistProps) {
  
  return (
    <div className="flex flex-col h-full glass-panel rounded-2xl overflow-hidden flex-1 shadow-[0_0_40px_rgba(29,185,84,0.05)]">
      <div className="p-6 pb-4 border-b border-white/5 bg-white/[0.02] flex flex-col gap-4">
        <div className="relative group">
          <input
            value={playlistName}
            onChange={(e) => onNameChange(e.target.value)}
            className="w-full bg-transparent border-b-2 border-transparent hover:border-white/10 focus:border-primary text-2xl font-bold font-display tracking-tight text-foreground focus:outline-none px-0 py-1 transition-all"
            placeholder="Name your playlist"
          />
          <PenLine className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity" />
        </div>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <TrackList 
          tracks={playlistTracks} 
          onAction={onRemove} 
          isRemoval={true}
          emptyMessage="Your playlist is empty. Add some tracks!"
        />
      </div>

      <div className="p-6 pt-4 border-t border-white/5 bg-card/50">
        <button
          onClick={onSave}
          disabled={playlistTracks.length === 0 || isSaving}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-bold tracking-[0.1em] text-sm uppercase shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300 flex items-center justify-center gap-2"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Saving to Spotify...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              Save to Spotify
            </>
          )}
        </button>
      </div>
    </div>
  );
}

import { SpotifyTrack } from "@/lib/spotify";
import { TrackList } from "./TrackList";

interface SearchResultsProps {
  searchResults: SpotifyTrack[];
  onAdd: (track: SpotifyTrack) => void;
}

export function SearchResults({ searchResults, onAdd }: SearchResultsProps) {
  return (
    <div className="flex flex-col h-full glass-panel rounded-2xl overflow-hidden flex-1">
      <div className="p-6 pb-4 border-b border-white/5 bg-white/[0.02]">
        <h2 className="text-2xl font-bold font-display tracking-tight text-gradient">
          Results
        </h2>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <TrackList 
          tracks={searchResults} 
          onAction={onAdd} 
          isRemoval={false}
          emptyMessage="Search for a song to see results"
        />
      </div>
    </div>
  );
}

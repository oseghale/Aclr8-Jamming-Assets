import { SpotifyTrack } from "@/lib/spotify";
import { Track } from "./Track";
import { AnimatePresence } from "framer-motion";
import { Music2 } from "lucide-react";

interface TrackListProps {
  tracks: SpotifyTrack[];
  onAction: (track: SpotifyTrack) => void;
  isRemoval?: boolean;
  emptyMessage?: string;
}

export function TrackList({ 
  tracks, 
  onAction, 
  isRemoval = false,
  emptyMessage = "No tracks found" 
}: TrackListProps) {
  
  if (tracks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
          <Music2 className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 w-full">
      <AnimatePresence mode="popLayout">
        {tracks.map((track) => (
          <Track 
            key={`${isRemoval ? 'playlist' : 'search'}-${track.id}`}
            track={track} 
            onAction={onAction} 
            isRemoval={isRemoval} 
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

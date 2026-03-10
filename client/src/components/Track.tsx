import { SpotifyTrack } from "@/lib/spotify";
import { Plus, Minus, Music } from "lucide-react";
import { motion } from "framer-motion";

interface TrackProps {
  track: SpotifyTrack;
  onAction: (track: SpotifyTrack) => void;
  isRemoval?: boolean;
}

function formatDuration(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = ((ms % 60000) / 1000).toFixed(0);
  return `${minutes}:${Number(seconds) < 10 ? '0' : ''}${seconds}`;
}

export function Track({ track, onAction, isRemoval = false }: TrackProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.01 }}
      className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/5"
    >
      {/* Thumbnail */}
      <div className="relative w-12 h-12 flex-shrink-0 bg-muted rounded-md overflow-hidden shadow-md">
        {track.imageUrl ? (
          <img 
            src={track.imageUrl} 
            alt={track.album} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-secondary">
            <Music className="w-5 h-5 text-muted-foreground" />
          </div>
        )}
        
        {/* Play overlay effect (purely visual for this scope) */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Music className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Track Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-base font-semibold text-foreground truncate group-hover:text-primary transition-colors">
          {track.name}
        </h4>
        <div className="flex items-center gap-2 text-sm text-muted-foreground truncate">
          <span className="truncate">{track.artist}</span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/50"></span>
          <span className="truncate">{track.album}</span>
        </div>
      </div>

      {/* Duration & Action */}
      <div className="flex items-center gap-4 pl-2">
        <span className="text-xs text-muted-foreground font-mono opacity-0 group-hover:opacity-100 transition-opacity">
          {formatDuration(track.duration_ms)}
        </span>
        
        <button
          onClick={() => onAction(track)}
          className={`
            w-8 h-8 rounded-full flex items-center justify-center
            transition-all duration-200 border
            ${isRemoval 
              ? 'border-white/10 hover:border-destructive hover:bg-destructive/10 text-muted-foreground hover:text-destructive' 
              : 'border-white/10 hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary'
            }
          `}
          aria-label={isRemoval ? "Remove from playlist" : "Add to playlist"}
        >
          {isRemoval ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
      </div>
    </motion.div>
  );
}

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

interface SearchBarProps {
  onSearch: (term: string) => void;
  isSearching: boolean;
}

export function SearchBar({ onSearch, isSearching }: SearchBarProps) {
  const [term, setTerm] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (term.trim()) {
      onSearch(term);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative flex items-center">
          <div className="absolute left-6 text-muted-foreground">
            {isSearching ? (
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
            ) : (
              <Search className="w-5 h-5 group-focus-within:text-primary transition-colors" />
            )}
          </div>
          
          <input
            type="text"
            placeholder="What do you want to listen to?"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="w-full h-16 pl-14 pr-32 rounded-full bg-card/90 border-2 border-white/5 text-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-card shadow-xl transition-all duration-300 font-medium"
          />
          
          <button
            type="submit"
            disabled={!term.trim() || isSearching}
            className="absolute right-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold tracking-wide text-sm hover:scale-105 hover:bg-primary/90 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all duration-200"
          >
            SEARCH
          </button>
        </div>
      </form>
    </div>
  );
}

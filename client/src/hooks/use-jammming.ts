import { useState, useCallback } from 'react';
import { Spotify, SpotifyTrack } from '../lib/spotify';
import { useToast } from './use-toast';

export function useJammming() {
  const [searchResults, setSearchResults] = useState<SpotifyTrack[]>([]);
  const [playlistTracks, setPlaylistTracks] = useState<SpotifyTrack[]>([]);
  const [playlistName, setPlaylistName] = useState<string>('New Playlist');
  const [isSearching, setIsSearching] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const search = useCallback(async (term: string) => {
    if (!term.trim()) return;
    setIsSearching(true);
    
    try {
      // Calling getAccessToken here will redirect if we don't have a token
      const results = await Spotify.search(term);
      setSearchResults(results);
    } catch (error) {
      toast({
        title: "Search failed",
        description: error instanceof Error ? error.message : "Could not connect to Spotify",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  }, [toast]);

  const addTrack = useCallback((track: SpotifyTrack) => {
    if (playlistTracks.find(savedTrack => savedTrack.id === track.id)) {
      return; // Already in playlist
    }
    setPlaylistTracks(prev => [...prev, track]);
  }, [playlistTracks]);

  const removeTrack = useCallback((track: SpotifyTrack) => {
    setPlaylistTracks(prev => prev.filter(savedTrack => savedTrack.id !== track.id));
  }, []);

  const savePlaylist = useCallback(async () => {
    if (!playlistName.trim()) {
      toast({
        title: "Name required",
        description: "Please enter a name for your playlist.",
        variant: "destructive"
      });
      return;
    }

    if (playlistTracks.length === 0) {
      toast({
        title: "Playlist empty",
        description: "Please add some tracks before saving.",
        variant: "destructive"
      });
      return;
    }

    setIsSaving(true);
    try {
      const trackUris = playlistTracks.map(track => track.uri);
      const success = await Spotify.savePlaylist(playlistName, trackUris);
      
      if (success) {
        toast({
          title: "Success!",
          description: `Saved "${playlistName}" to your Spotify account.`,
        });
        // Reset state after successful save
        setPlaylistName('New Playlist');
        setPlaylistTracks([]);
      }
    } catch (error) {
      toast({
        title: "Failed to save",
        description: "An error occurred while saving to Spotify.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  }, [playlistName, playlistTracks, toast]);

  return {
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
  };
}

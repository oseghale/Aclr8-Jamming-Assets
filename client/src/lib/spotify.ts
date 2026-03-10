export interface SpotifyTrack {
  id: string;
  name: string;
  artist: string;
  album: string;
  uri: string;
  imageUrl?: string;
  duration_ms: number;
}

const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
// Use window.location.origin, but ensure no trailing slash
const redirectUri = typeof window !== 'undefined' ? window.location.origin : '';

let accessToken: string | undefined;

export const Spotify = {
  getAccessToken(): string {
    if (accessToken) {
      return accessToken;
    }

    if (typeof window === 'undefined') return '';

    // Check for access token match
    const accessTokenMatch = window.location.href.match(/access_token=([^&]*)/);
    const expiresInMatch = window.location.href.match(/expires_in=([^&]*)/);

    if (accessTokenMatch && expiresInMatch) {
      accessToken = accessTokenMatch[1];
      const expiresIn = Number(expiresInMatch[1]);

      // Clear the parameters from the URL so the app doesn't try grabbing the access token after it has expired
      window.setTimeout(() => {
        accessToken = '';
      }, expiresIn * 1000);
      window.history.pushState('Access Token', '', '/');
      return accessToken;
    } else {
      if (!clientId) {
        throw new Error('VITE_SPOTIFY_CLIENT_ID is not configured');
      }
      
      const accessUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&response_type=token&scope=playlist-modify-public&redirect_uri=${encodeURIComponent(redirectUri)}`;
      window.location.href = accessUrl;
      // Return empty string while redirecting
      return '';
    }
  },

  async search(term: string): Promise<SpotifyTrack[]> {
    if (!term) return [];
    
    const token = this.getAccessToken();
    if (!token) return []; // Still redirecting or missing client ID

    try {
      const response = await fetch(`https://api.spotify.com/v1/search?type=track&q=${encodeURIComponent(term)}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch from Spotify API');
      }

      const jsonResponse = await response.json();
      if (!jsonResponse.tracks) {
        return [];
      }

      return jsonResponse.tracks.items.map((track: any) => ({
        id: track.id,
        name: track.name,
        artist: track.artists[0].name,
        album: track.album.name,
        uri: track.uri,
        imageUrl: track.album.images[0]?.url,
        duration_ms: track.duration_ms
      }));
    } catch (error) {
      console.error('Error searching Spotify:', error);
      return [];
    }
  },

  async savePlaylist(name: string, trackUris: string[]): Promise<boolean> {
    if (!name || !trackUris.length) return false;

    const token = this.getAccessToken();
    if (!token) return false;

    const headers = { Authorization: `Bearer ${token}` };
    let userId: string;

    try {
      // 1. Get current user's ID
      const userResponse = await fetch('https://api.spotify.com/v1/me', { headers });
      if (!userResponse.ok) throw new Error('Could not get user profile');
      const userJsonResponse = await userResponse.json();
      userId = userJsonResponse.id;

      // 2. Create a new playlist
      const createPlaylistResponse = await fetch(`https://api.spotify.com/v1/users/${userId}/playlists`, {
        method: 'POST',
        headers: {
          ...headers,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name, description: 'Created with Jammming' }),
      });
      if (!createPlaylistResponse.ok) throw new Error('Could not create playlist');
      const playlistJsonResponse = await createPlaylistResponse.json();
      const playlistId = playlistJsonResponse.id;

      // 3. Add tracks to the new playlist
      const addTracksResponse = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/tracks`, {
        method: 'POST',
        headers: {
          ...headers,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ uris: trackUris }),
      });

      if (!addTracksResponse.ok) throw new Error('Could not add tracks to playlist');
      
      return true;
    } catch (error) {
      console.error('Error saving playlist:', error);
      throw error;
    }
  }
};

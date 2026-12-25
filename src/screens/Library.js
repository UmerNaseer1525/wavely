import { useCallback } from 'react';
import { Text } from 'react-native';
import { TrackList } from '../components/ui';
import { byId } from '../lib/audius';
import { supabase } from '../lib/supabase';
import { title } from '../theme';
import { useTracks } from './useTracks';

export default function Library({ user }) {
  const list = useTracks(useCallback(async () => {
    if (!user) return [];
    const { data, error } = await supabase.from('liked_tracks').select('track_id').order('liked_at', { ascending: false });
    if (error) throw error;
    return Promise.all(data.map((r) => byId(r.track_id)));
  }, [user]));
  return <TrackList {...list} header={<Text style={title}>{user ? 'Liked songs' : 'Log in to like songs'}</Text>} />;
}

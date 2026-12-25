import { useCallback, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Button, TrackList } from '../components/ui';
import { trending } from '../lib/audius';
import { c, title } from '../theme';
import { useTracks } from './useTracks';

const genres = ['All', 'Pop', 'Electronic', 'Hip-Hop/Rap', 'Acoustic'];

export default function Home() {
  const [genre, setGenre] = useState('All');
  const list = useTracks(useCallback(() => trending(genre === 'All' ? '' : genre), [genre]));
  return (
    <TrackList {...list} header={
      <View style={{ paddingTop: 14 }}>
        <Text style={{ color: c.aqua, fontSize: 11, letterSpacing: 2, fontWeight: '700', marginBottom: 8 }}>W A V E L Y</Text>
        <Text style={{ ...title, fontSize: 32, marginBottom: 5 }}>Find your flow.</Text>
        <Text style={{ color: c.dim, fontSize: 14, marginBottom: 22 }}>Fresh sounds for wherever you are.</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
          <Text style={{ color: c.text, fontSize: 18, fontWeight: '700', flex: 1 }}>Trending now</Text>
          <Text style={{ color: c.dim, fontSize: 12 }}>UPDATED DAILY</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 18 }}>
          {genres.map((g) => <Button key={g} label={g} compact ghost={g !== genre} onPress={() => setGenre(g)} />)}
        </ScrollView>
      </View>
    } />
  );
}

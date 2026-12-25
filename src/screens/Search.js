import { useCallback, useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { TrackList } from '../components/ui';
import { search } from '../lib/audius';
import { c, title } from '../theme';
import { useTracks } from './useTracks';

export default function Search() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  useEffect(() => { const t = setTimeout(() => setQuery(text.trim()), 400); return () => clearTimeout(t); }, [text]);
  const list = useTracks(useCallback(() => (query ? search(query) : Promise.resolve([])), [query]));
  return (
    <View style={{ flex: 1 }}>
      <Text style={title}>Search</Text>
      <TextInput value={text} onChangeText={setText} placeholder="Songs or artists" placeholderTextColor={c.dim}
        style={{ color: c.text, backgroundColor: c.glass, borderRadius: 12, padding: 14, marginBottom: 16 }} />
      <TrackList {...list} />
    </View>
  );
}

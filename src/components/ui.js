import { ActivityIndicator, Animated, FlatList, Image, Pressable, Text, View } from 'react-native';
import { useEffect, useRef } from 'react';
import { usePlayer } from '../PlayerContext';
import { c } from '../theme';

export function Waveform({ active = true, count = 24, color = c.aqua, height = 42 }) {
  const values = useRef(Array.from({ length: count }, () => new Animated.Value(0.2))).current;

  useEffect(() => {
    const animations = values.map((value, index) => {
      value.stopAnimation();
      if (!active) {
        value.setValue(0.2 + ((index * 17) % 7) / 14);
        return null;
      }
      const delay = (index * 53) % 360;
      return Animated.loop(Animated.sequence([
        Animated.delay(delay),
        Animated.timing(value, { toValue: 0.35 + ((index * 13) % 10) / 12, duration: 240 + (index % 4) * 90, useNativeDriver: true }),
        Animated.timing(value, { toValue: 0.16 + ((index * 7) % 5) / 20, duration: 280 + (index % 3) * 100, useNativeDriver: true }),
      ]));
    }).filter(Boolean);

    animations.forEach((animation) => animation.start());
    return () => animations.forEach((animation) => animation.stop());
  }, [active, values]);

  return (
    <View accessibilityLabel={active ? 'Animated audio waveform' : 'Audio waveform'} style={{ height, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
      {values.map((value, index) => (
        <Animated.View key={index} style={{ width: 3, height: '100%', maxHeight: height * 0.9, borderRadius: 3, backgroundColor: color,
          transform: [{ scaleY: value }] }} />
      ))}
    </View>
  );
}

export const Button = ({ label, onPress, ghost, compact = false }) => (
  <Pressable onPress={onPress} style={({ pressed, hovered }) => ({
    minHeight: compact ? 38 : 48, borderRadius: 14, borderWidth: 1, borderColor: ghost ? c.line : c.accent,
    backgroundColor: ghost ? (hovered || pressed ? c.glass : 'transparent') : c.accent,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: compact ? 15 : 20,
    marginBottom: compact ? 0 : 12, opacity: pressed ? 0.82 : 1,
    transform: [{ scale: pressed ? 0.97 : hovered ? 1.025 : 1 }],
  })}>
    <Text style={{ color: ghost ? c.text : '#11101a', fontSize: compact ? 13 : 16, fontWeight: '700' }}>{label}</Text>
  </Pressable>
);

export const Row = ({ track, onPress }) => (
  <Pressable onPress={onPress} style={({ pressed, hovered }) => ({
    flexDirection: 'row', alignItems: 'center', marginBottom: 8, padding: 8, borderRadius: 16,
    backgroundColor: hovered || pressed ? c.surface : 'transparent', opacity: pressed ? 0.82 : 1,
  })}>
    <Image source={{ uri: track.art }} style={{ width: 56, height: 56, borderRadius: 13, backgroundColor: c.glass }} />
    <View style={{ flex: 1, marginLeft: 12, marginRight: 8 }}>
      <Text numberOfLines={1} style={{ color: c.text, fontWeight: '600' }}>{track.title}</Text>
      <Text numberOfLines={1} style={{ color: c.dim, marginTop: 4, fontSize: 13 }}>{track.artist}</Text>
    </View>
    <Text style={{ color: c.aqua, fontSize: 18, paddingHorizontal: 8 }}>▶</Text>
  </Pressable>
);

export function TrackList({ tracks, error, retry, header }) {
  const { play } = usePlayer();
  return (
    <FlatList data={tracks ?? []} keyExtractor={(t) => t.id} ListHeaderComponent={header}
      contentContainerStyle={{ paddingBottom: 18 }}
      renderItem={({ item, index }) => <Row track={item} onPress={() => play(tracks, index)} />}
      ListEmptyComponent={error
        ? <View><Text style={{ color: c.text, marginBottom: 12 }}>{error}. Check your internet.</Text><Button label="Retry" onPress={retry} /></View>
        : tracks ? <Text style={{ color: c.dim }}>No songs here yet.</Text> : <ActivityIndicator color={c.accent} />} />
  );
}

export function MiniPlayer({ open }) {
  const { track, status, toggle } = usePlayer();
  if (!track) return null;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: c.surface, borderRadius: 18, padding: 8, marginBottom: 8, borderWidth: 1, borderColor: c.line }}>
      <Pressable onPress={open} style={{ flexDirection: 'row', alignItems: 'center', flex: 1, minWidth: 0 }}>
        <Image source={{ uri: track.art }} style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: c.glass }} />
        <View style={{ flex: 1, marginHorizontal: 10, minWidth: 0 }}>
          <Text numberOfLines={1} style={{ color: c.text, fontWeight: '600', fontSize: 13 }}>{track.title}</Text>
          <Text numberOfLines={1} style={{ color: c.dim, fontSize: 11, marginTop: 3 }}>{track.artist}</Text>
        </View>
        <Waveform active={status.playing} count={12} height={30} />
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={status.playing ? 'Pause' : 'Play'} onPress={toggle}
        style={({ pressed }) => ({ width: 44, height: 44, borderRadius: 22, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center', marginLeft: 10, opacity: pressed ? 0.75 : 1 })}>
        <Text style={{ color: '#11101a', fontWeight: '700', fontSize: 16 }}>{status.playing ? 'Ⅱ' : '▶'}</Text>
      </Pressable>
    </View>
  );
}

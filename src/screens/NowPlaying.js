import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { Button, Waveform } from '../components/ui';
import { supabase } from '../lib/supabase';
import { usePlayer } from '../PlayerContext';
import { c, title } from '../theme';

const time = (s = 0) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function NowPlaying({ user, close }) {
  const { track, status, toggle, next, previous, seek } = usePlayer();
  const [width, setWidth] = useState(1);
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const artworkSize = Math.min(screenWidth - 48, screenHeight * 0.42, 360);
  const like = async () => {
    if (!user) return Alert.alert('Log in to like songs');
    const { error } = await supabase.from('liked_tracks').upsert({ user_id: user.id, track_id: track.id });
    Alert.alert(error ? 'Could not save. Try again.' : 'Added to liked songs');
  };
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, paddingTop: 8, paddingBottom: 18 }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Button compact ghost label="‹  Back" onPress={close} />
        <Text style={{ color: c.dim, fontSize: 11, letterSpacing: 1.5, fontWeight: '700', marginLeft: 'auto', marginRight: 'auto' }}>NOW PLAYING</Text>
        <View style={{ width: 68 }} />
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', minHeight: 0 }}>
        <View style={{ width: artworkSize, maxWidth: '100%', alignSelf: 'center', padding: 8, borderRadius: 28, backgroundColor: c.surface, marginBottom: 22 }}>
          <Image source={{ uri: track.art }} style={{ width: '100%', aspectRatio: 1, borderRadius: 22, backgroundColor: c.glass }} />
        </View>
        <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', minHeight: 42, marginBottom: 16 }}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text numberOfLines={1} style={{ color: c.text, fontSize: 22, fontWeight: '700' }}>{track.title}</Text>
            <Text numberOfLines={1} style={{ color: c.dim, marginTop: 5 }}>{track.artist} · via Audius</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Like this song" onPress={like} style={({ pressed }) => ({ padding: 10, opacity: pressed ? 0.6 : 1 })}>
            <Text style={{ color: c.aqua, fontSize: 23 }}>♡</Text>
          </Pressable>
        </View>
        <View style={{ width: '100%', marginBottom: 14 }}>
          <Waveform active={status.playing} count={40} height={48} />
          <Pressable onLayout={(e) => setWidth(e.nativeEvent.layout.width)} onPress={(e) => seek(e.nativeEvent.locationX / width)}
            accessibilityRole="adjustable" accessibilityLabel="Playback position" style={{ height: 26, justifyContent: 'center' }}>
            <View pointerEvents="none" style={{ height: 4, backgroundColor: c.line, borderRadius: 4 }}>
              <View style={{ height: 4, borderRadius: 4, backgroundColor: c.aqua, width: `${Math.min(100, (status.currentTime / (status.duration || 1)) * 100)}%` }} />
            </View>
          </Pressable>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: c.dim, fontSize: 12 }}>{time(status.currentTime)}</Text>
            <Text style={{ color: c.dim, fontSize: 12 }}>{time(status.duration)}</Text>
          </View>
        </View>
        <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginTop: 8 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Previous song" onPress={previous} style={({ pressed }) => ({ padding: 16, opacity: pressed ? 0.6 : 1 })}>
            <Text style={{ color: c.text, fontSize: 25 }}>◀|</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={status.playing ? 'Pause song' : 'Play song'} onPress={toggle}
            style={({ pressed }) => ({ width: 68, height: 68, borderRadius: 34, backgroundColor: c.aqua, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.93 : 1 }] })}>
            <Text style={{ color: c.bg, fontSize: 24, fontWeight: '700' }}>{status.playing ? 'Ⅱ' : '▶'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Next song" onPress={next} style={({ pressed }) => ({ padding: 16, opacity: pressed ? 0.6 : 1 })}>
            <Text style={{ color: c.text, fontSize: 25 }}>|▶</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

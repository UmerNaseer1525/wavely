import { useEffect, useState } from 'react';
import { Pressable, StatusBar, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MiniPlayer } from './src/components/ui';
import { supabase } from './src/lib/supabase';
import { PlayerProvider } from './src/PlayerContext';
import Account from './src/screens/Account';
import Home from './src/screens/Home';
import Library from './src/screens/Library';
import NowPlaying from './src/screens/NowPlaying';
import Search from './src/screens/Search';
import { c } from './src/theme';

const screens = { Home, Search, Library, Profile: Account };
const tabs = {
  Home: { icon: '⌂', label: 'Home' },
  Search: { icon: '⌕', label: 'Search' },
  Library: { icon: '♫', label: 'Library' },
  Profile: { icon: '◉', label: 'Profile' },
};

export default function App() {
  const [tab, setTab] = useState('Home');
  const [playing, setPlaying] = useState(false);
  const [user, setUser] = useState(null);
  const { width } = useWindowDimensions();
  const horizontalPadding = width < 380 ? 14 : 20;
  useEffect(() => {
    const sub = supabase?.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub?.data.subscription.unsubscribe();
  }, []);
  const Screen = screens[tab];
  return (
    <SafeAreaProvider>
      <PlayerProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
          <StatusBar barStyle="light-content" backgroundColor={c.bg} />
          <View style={{ flex: 1, width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: horizontalPadding }}>
            {playing ? <NowPlaying user={user} close={() => setPlaying(false)} /> : (
              <>
                <View style={{ flex: 1, minHeight: 0 }}><Screen user={user} /></View>
                <MiniPlayer open={() => setPlaying(true)} />
                <View accessibilityRole="tablist" style={{ flexDirection: 'row', backgroundColor: c.surface, borderRadius: 20, padding: 5, marginBottom: 4, borderWidth: 1, borderColor: c.line }}>
                  {Object.keys(screens).map((name) => {
                    const selected = name === tab;
                    return (
                      <Pressable key={name} accessibilityRole="tab" accessibilityState={{ selected }} onPress={() => setTab(name)}
                        style={({ pressed, hovered }) => ({
                          flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 56, borderRadius: 16,
                          backgroundColor: selected ? '#22283a' : hovered ? c.glass : 'transparent',
                          opacity: pressed ? 0.75 : 1, transform: [{ scale: pressed ? 0.96 : 1 }],
                        })}>
                        <Text style={{ color: selected ? c.aqua : c.dim, fontSize: 20, lineHeight: 24 }}>{tabs[name].icon}</Text>
                        <Text style={{ color: selected ? c.text : c.dim, fontSize: 10, fontWeight: selected ? '700' : '500', marginTop: 2 }}>{tabs[name].label}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </>
            )}
          </View>
        </SafeAreaView>
      </PlayerProvider>
    </SafeAreaProvider>
  );
}

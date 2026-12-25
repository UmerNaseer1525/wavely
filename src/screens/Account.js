import { useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { Button } from '../components/ui';
import { supabase } from '../lib/supabase';
import { c, title } from '../theme';

const input = { color: c.text, backgroundColor: c.glass, borderRadius: 12, padding: 14, marginBottom: 12 };

export default function Account({ user }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  if (!supabase) return <Text style={{ color: c.text }}>Guest mode. Add your Supabase keys to .env to turn on accounts.</Text>;

  const run = async (action, ok) => {
    const { error } = await action();
    if (error || ok) Alert.alert(error ? error.message : ok);
  };
  const remove = () => Alert.alert('Delete account?', 'This removes your data for good.', [
    { text: 'Cancel' },
    { text: 'Delete', style: 'destructive', onPress: () => run(async () => {
      const res = await supabase.rpc('delete_account');
      if (!res.error) await supabase.auth.signOut({ scope: 'local' });
      return res;
    }) },
  ]);

  if (user) return (
    <View><Text style={title}>Profile</Text><Text style={{ color: c.dim, marginBottom: 16 }}>{user.email}</Text>
      <Button label="Log out" onPress={() => run(() => supabase.auth.signOut())} />
      <Button ghost label="Delete account" onPress={remove} /></View>
  );
  return (
    <View><Text style={title}>Welcome to Wavely</Text>
      <TextInput style={input} placeholder="Email" placeholderTextColor={c.dim} autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={input} placeholder="Password" placeholderTextColor={c.dim} secureTextEntry value={password} onChangeText={setPassword} />
      <Button label="Log in" onPress={() => run(() => supabase.auth.signInWithPassword({ email, password }))} />
      <Button ghost label="Create account" onPress={() => run(() => supabase.auth.signUp({ email, password }), 'Check your email to confirm your account')} />
    </View>
  );
}

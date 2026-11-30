import { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { client, configured } from '../lib/client';
import { styles } from '../lib/theme';
import { Button } from '../components/Button';
export function SignIn() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function signIn() {
    setBusy(true); setError('');
    try {
      const { error: problem } = sentTo
        ? await client.auth.verifyOtp({ email: sentTo, token: code.trim(), type: 'email' })
        : await client.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } });
      if (problem) throw problem;
      if (!sentTo) setSentTo(email.trim());
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Sign-in failed. Check your connection and retry.'); }
    finally { setBusy(false); }
  }
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
    <Text style={styles.label}>DELIVERY / RIDER</Text>
    <Text style={styles.title}>Your next delivery{ '\n' }starts here.</Text>
    <Text style={styles.body}>Sign in with the rider account provided by your company.</Text>
    {!configured ? <View style={styles.panel}><Text style={styles.heading}>Connection setup required</Text>
      <Text style={styles.body}>Add the company Supabase URL and public key to the app environment, then restart the app.</Text></View> : <View style={styles.panel}>
      <Text style={styles.heading}>Sign in</Text>
      <Text style={styles.muted}>Email address</Text>
      <TextInput accessibilityLabel="Email address" autoCapitalize="none" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail} style={styles.input} />
      {sentTo ? <><Text style={styles.muted}>Enter the sign-in code sent to {sentTo}.</Text>
        <TextInput accessibilityLabel="Sign-in code" autoComplete="one-time-code" keyboardType="number-pad" value={code} onChangeText={setCode} style={styles.input} />
        <Button quiet title="Use another email" onPress={() => { setSentTo(''); setCode(''); }} />
      </> : null}
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      <Button title={busy ? 'Please wait…' : sentTo ? 'Verify code' : 'Send sign-in code'} disabled={busy || !email.trim() || Boolean(sentTo && !code.trim())} onPress={signIn} />
    </View>}
  </ScrollView>;
}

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
        : await client.auth.signInWithOtp({ email: email.trim().toLowerCase(), options: { shouldCreateUser: false, emailRedirectTo: 'delivery-rider:///' } });
      if (problem) throw problem;
      if (!sentTo) setSentTo(email.trim().toLowerCase());
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Sign-in failed. Check your connection and retry.'); }
    finally { setBusy(false); }
  }
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
    <View style={{ backgroundColor: '#FFE9A1', borderRadius: 28, padding: 26, minHeight: 220, justifyContent: 'space-between' }}>
      <Text style={styles.label}>DELIVERY / RIDER</Text>
      <View><Text style={styles.title}>Your next delivery{ '\n' }starts here.</Text>
        <Text style={styles.body}>Sign in with the email assigned to your rider account.</Text></View>
    </View>
    {!configured ? <View style={styles.panel}><Text style={styles.heading}>Connection setup required</Text>
      <Text style={styles.body}>Add the company Supabase URL and public key to the app environment, then restart the app.</Text></View> : <View style={styles.panel}>
      <Text style={styles.heading}>{sentTo ? 'Check your email' : 'Welcome back'}</Text>
      <Text style={styles.muted}>Email address</Text>
      <TextInput accessibilityLabel="Email address" autoCapitalize="none" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail} style={styles.input} />
      {sentTo ? <><Text style={styles.muted}>Open the sign-in link sent to {sentTo}. If your email contains a code, enter it below. Check spam if it does not arrive.</Text>
        <TextInput accessibilityLabel="Sign-in code" autoComplete="one-time-code" keyboardType="number-pad" maxLength={8} value={code} onChangeText={setCode} style={styles.input} />
        <Button quiet title="Use another email" onPress={() => { setSentTo(''); setCode(''); }} />
        <Button quiet title="Resend code" disabled={busy} onPress={() => { void (async () => { setBusy(true); setError(''); const { error: problem } = await client.auth.signInWithOtp({ email: sentTo, options: { shouldCreateUser: false, emailRedirectTo: 'delivery-rider:///' } }); setError(problem ? problem.message : 'A new code was requested.'); setBusy(false); })(); }} />
      </> : null}
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      <Button title={busy ? 'Please wait…' : sentTo ? 'Verify code' : 'Email me a sign-in link'} disabled={busy || !email.trim() || Boolean(sentTo && !code.trim())} onPress={signIn} />
    </View>}
  </ScrollView>;
}

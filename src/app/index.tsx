import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../lib/auth';
import { client } from '../../lib/client';
import { styles } from '../../lib/theme';
import { SignIn } from '../../screens/SignIn';
import { Button } from '../../components/Button';
import { Work } from '../../screens/Work';
export default function Index() {
  const auth = useAuth();
  return <SafeAreaView style={styles.page}>
    {!auth.ready ? <ActivityIndicator /> : !auth.session ? <SignIn /> : auth.allowed ? <Work userId={auth.session.user.id} /> :
      <View style={styles.content}><Text style={styles.label}>DELIVERY / RIDER</Text>
        <Text style={styles.title}>{auth.allowed ? 'Welcome back.' : 'Checking rider access'}</Text>
        <Text style={styles.body}>{auth.error || 'Your rider account is connected.'}</Text>
        <Button quiet title="Refresh access" onPress={auth.refresh} />
        <Button quiet title="Sign out" onPress={() => { void client.auth.signOut(); }} />
      </View>}
  </SafeAreaView>;
}

import React, { useEffect } from 'react';
import {
  PermissionsAndroid,
  Platform,
  Alert,
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import HomeScreen from './src/screens/HomeScreen';

const requestPermissions = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
        PermissionsAndroid.PERMISSIONS.SEND_SMS,
      ]);

      const receiveSmsGranted = granted['android.permission.RECEIVE_SMS'] === PermissionsAndroid.RESULTS.GRANTED;
      const sendSmsGranted =  granted['android.permission.SEND_SMS'] === PermissionsAndroid.RESULTS.GRANTED;

      if (!receiveSmsGranted || !sendSmsGranted) {
        Alert.alert(
          'دسترسی رد شد',
          'برای ارسال و دریافت پیامک، باید همه‌ی دسترسی‌ها را بدهید.',
        );
      } else {
        console.log('All required permissions granted.');
      }

    } catch (err) {
      console.warn('Permission error:', err);
    }
  }
};

const App: React.FC = () => {

  useEffect(() => {
    requestPermissions();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#ffffff"
      />
      <HomeScreen />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

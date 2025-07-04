import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Download,Share,RefreshCcw,Smartphone,Check } from "lucide-react-native";
import { Image } from 'react-native';
import { getSetting, updateSettingsFromServer,setSetting } from '../database/configStorage';


const HomeScreen: React.FC = () => {
  const [senderNumber, setSenderNumber] = useState<string>('');
  const [receiverNumber, setReceiverNumber] = useState<string>('');
  const [baarbargNumber, setBaarbargNumber] = useState<string>('');
  const [updateDataDisable,setupdateDataDisable] = useState<boolean>(false);
  const [PhoneNumberDisable,setPhoneNumberDisable] = useState<boolean>(false);
  useEffect(() => {
    (async () => {
      setBaarbargNumber(await getSetting('baarbargNumber'));
      if((await getSetting('trusted_sender') == null || await getSetting('trusted_sender') == "") || (await getSetting('forward_to') == null || await getSetting('forward_to') == "")){
        setupdateDataDisable(true)
        await updateSettingsFromServer()
        .then(async (res) => {
          if (res === 'success') {
            setSenderNumber(await getSetting('trusted_sender'));
            setReceiverNumber(await getSetting('forward_to'));
          }
        })
        .catch(() => {
          Alert.alert('❌ خطا', 'بروزرسانی تنظیمات با خطا مواجه شد.');
        })
        .finally(() => setupdateDataDisable(false))
      }else{
        setSenderNumber(await getSetting('trusted_sender'));
        setReceiverNumber(await getSetting('forward_to'));
      }
      
    })();
  }, []);


  const onDisplayNotification = () => {
    setupdateDataDisable(true)
    updateSettingsFromServer()
      .then((res) => {
        if (res === 'success') {
          Alert.alert('', '✅ اطلاعات با موفقیت بروزرسانی شد.', [
            { text: 'بستن', onPress: () => {} },
          ]);

          // مقادیر جدید رو دوباره بگیریم (بعد از بروزرسانی)
          (async () => {
            setSenderNumber(await getSetting('trusted_sender'));
            setReceiverNumber(await getSetting('forward_to'));
            
          })();
        } else {
          Alert.alert('', res.toString(), [
            { text: 'بستن', onPress: () => {} },
          ]);
        }
      })
      .catch(() => {
        Alert.alert('❌ خطا', 'بروزرسانی تنظیمات با خطا مواجه شد.');
      })
      .finally(() => setupdateDataDisable(false))
  };

  const updateBaarbargPhone = async () => {
    setPhoneNumberDisable(true)
    if(baarbargNumber !== "" && baarbargNumber.length === 11 && baarbargNumber.startsWith('09')){
      if(baarbargNumber !== receiverNumber && baarbargNumber !== senderNumber){
        await setSetting('baarbargNumber',baarbargNumber)
        Alert.alert('', '✅ شماره باربرگ با موفقیت بروزرسانی شد.', [
          { text: 'بستن', onPress: () => {} },
        ]);
      }else{
        Alert.alert('', '❌ شماره وارد شده نمیتواند یکی از شماره های گیرنده یا فرستنده باشد.', [
        { text: 'بستن', onPress: () => {} },
      ]);
      }
      
    }else{
      Alert.alert('', '❌ شماره وارد شده معتبر نمیباشد.', [
        { text: 'بستن', onPress: () => {} },
      ]);
    }
    setPhoneNumberDisable(false)
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6C5CE7" />
      
      {/* Beautiful Header */}
      <LinearGradient
        colors={['#6C5CE7', '#A29BFE', '#74B9FF']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={['#e9ecef', '#dee2e6']}
              style={styles.logoCircle}
            >
              <Image source={require('../assets/images/logo.png')} style={{ width: 50, height: 50 }}/>
            </LinearGradient>
          </View>
          <Text style={styles.appTitle}>پیامک یار</Text>
          <Text style={styles.appSubtitle}>سامانه هوشمند مدیریت پیامک</Text>
          
          {/* Decorative elements */}
          <View style={styles.decorativeCircle1} />
          <View style={styles.decorativeCircle2} />
          <View style={styles.decorativeCircle3} />
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Phone Numbers Section */}
        <View style={styles.mainCard}>

          {/* Baarbarg Number Input */}
          <View style={[styles.inputSection,{borderBottomWidth:1,borderBottomColor:'#dee2e6',paddingBottom:20,marginBottom:20}]}>
            <Text style={styles.inputLabel}>
               شماره باربرگ
            </Text>
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapperActive}>
                <LinearGradient
                  colors={['#48cae4', '#48cae4']}
                  style={styles.inputIconGradient}
                >
                  <Smartphone size={16} color="#ffffff" />
                </LinearGradient>
                <TextInput
                  style={[styles.textInput]}
                  value={baarbargNumber}
                  keyboardType='phone-pad'
                  maxLength={11}
                  placeholder='شماره باربرگ'
                  placeholderTextColor={'#4d4d4d'}
                  onChangeText={(text) => setBaarbargNumber(text)}
                />
              </View>
              <TouchableOpacity
                style={styles.submitInput}
                onPress={updateBaarbargPhone}
                disabled={PhoneNumberDisable}
                activeOpacity={0.8}
              >
                <View style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={24} color="#ffffff" />
                </View>
              </TouchableOpacity>

            </View>
            <Text style={styles.guideText}>شماره ای که با آن در باربرگ ثبت نام کرده اید را وارد نمایید.</Text>
          </View>

          {/* Sender Number Input */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>
               شماره فرستنده
            </Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={['#7161ef', '#7161ef']}
                style={styles.inputIconGradient}
              >
                <Download size={16} color="#ffffff" />
              </LinearGradient>
              <TextInput
                style={styles.textInput}
                value={senderNumber}
                editable={false}
              />
            </View>
            
          </View>

          {/* Receiver Number Input */}
          <View style={styles.inputSection}>
            <Text style={[styles.inputLabel]}>
              شماره گیرنده
            </Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={['#00a8e8', '#00a8e8']}
                style={styles.inputIconGradient}
              >
                <Share size={16} color="#ffffff" />
              </LinearGradient>
              <TextInput
                style={styles.textInput}
                editable={false}
                value={receiverNumber}
              />
            </View>
          </View>
          <View style={styles.saveButtonContainer}>
            <TouchableOpacity style={styles.saveButton} onPress={onDisplayNotification} disabled={updateDataDisable}>
              <Text style={styles.saveButtonText}>بروزرسانی اطلاعات</Text>
              <RefreshCcw style={styles.saveButtonIcon} size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
          
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  guideText: {
    fontFamily:'Vazirmatn-Medium',
    textAlign:'right',
    fontSize:13,
    marginTop:10,
    color:'#3f37c9'
  },
  container: {
    flex: 1,
    backgroundColor: '#F8F9FF',
  },
  headerGradient: {
    paddingTop: 20,
    paddingBottom: 40,
    position: 'relative',
    overflow: 'hidden',
    borderBottomEndRadius:40,
    borderBottomStartRadius:40,
  },
  headerContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    position: 'relative',
  },
  logoContainer: {
    marginBottom: 15,
  },
  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appTitle: {
    fontSize: 32,
    color: '#FFFFFF',
    fontFamily:'Vazirmatn-Black',
    marginBottom: 5,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  appSubtitle: {
    fontSize: 16,
    color: '#E8E8FF',
    fontFamily:'Vazirmatn-Regular',

    textAlign: 'center',
  },
  decorativeCircle1: {
    position: 'absolute',
    top: -20,
    right: -30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: -15,
    left: -20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  decorativeCircle3: {
    position: 'absolute',
    top: 30,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  scrollContent: {
    padding: 20,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 10,
  },
  inputSection: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 12,
    textAlign: 'left',
    direction:'rtl',
    writingDirection: 'rtl',
    fontFamily:'Vazirmatn-Medium',
  },
  inputWrapper: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#F8F9FF',
    gap:10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E8E8FF',
    paddingHorizontal: 0,
    height: 60,
  },
  inputGroup:{
    display:'flex',
    flexDirection:'row-reverse',
    alignItems:'center',
    gap:10
  },
  submitInput:{
    width:60,
    height:60,
    backgroundColor:'#2ec4b6',
    borderRadius: 8,
    display:'flex',
    alignItems:'center',
    justifyContent:'center'
  },
  inputWrapperActive: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    gap:10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E8E8FF',
    paddingHorizontal: 0,
    height: 60,
    width:'79%'
  },
  inputIconGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#2D3436',
    paddingVertical: 0,
    textAlign:'right',
    marginLeft:10,
    fontFamily:'Vazirmatn-Regular',
    direction:'ltr'
  },
  textInputActive: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    paddingVertical: 0,
    textAlign:'right',
    marginLeft:10,
    fontFamily:'Vazirmatn-Regular',
    direction:'ltr',
    width:'80%'
  },
  saveButtonContainer: {
    marginTop: 8,
  },
  saveButton: {
    backgroundColor:'#2ec4b6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height:60,
    borderRadius: 8,
    position: 'relative',
  },
  saveButtonIcon: {
    marginLeft: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily:'Vazirmatn-Bold',
  },
  saveButtonSparkle: {
    position: 'absolute',
    right: 20,
  },
});

export default HomeScreen;
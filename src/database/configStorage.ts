import { NativeModules } from 'react-native';
import axios from 'axios';

// MySharedPreferences همون اسمیه که توی متد getName() در فایل SharedPreferencesModule.java تعریف کردیم
const { MySharedPreferences } = NativeModules;

/**
 * ذخیره یک مقدار (string) با یک کلید در SharedPreferences اندروید.
 * @param {string} key کلید مورد نظر.
 * @param {string} value مقداری که باید ذخیره شود.
 */
export const setSetting = async (key: string, value: string) => {
  try {
    // فراخوانی متد setString از ماژول نیتیو جاوا
    await MySharedPreferences.setString(key, value);
    // console.log(`✅ ذخیره شد: ${key} = ${value}`);
  } catch (e: any) {
    // console.error(`❌ خطا در ذخیره ${key}:`, e?.message || e);
    // برای دیباگ، stack trace رو هم نشون بده
    if (e?.stack) {
      // console.log('🪵 Stack Trace:', e.stack);
    }
  }
};

/**
 * خواندن یک مقدار (string) با یک کلید از SharedPreferences اندروید.
 * @param {string} key کلید مورد نظر.
 * @returns {Promise<string>} مقدار ذخیره شده یا یک رشته خالی اگر یافت نشد یا خطایی رخ داد.
 */
export const getSetting = async (key: string): Promise<string> => {
  try {
    // فراخوانی متد getString از ماژول نیتیو جاوا
    const value = await MySharedPreferences.getString(key);
    if (value !== null && value !== undefined) {
      return value;
    }
    // console.warn(`⚠️ هیچ مقداری برای ${key} پیدا نشد`);
    return "";
  } catch (e: any) {
    // console.error(`❌ خطا در خواندن ${key}:`, e?.message || e);
    return "";
  }
};

/**
 * دریافت و ذخیره تنظیمات از سرور (trusted_sender و forward_to).
 */
export const updateSettingsFromServer = async () => {
  const apiUrl = 'https://dailysbt.com/api/V1/sms-config';
  try {
    // console.log(`📡 شروع دریافت تنظیمات از سرور با Axios (form-urlencoded): ${apiUrl}`);

    const urlencoded = new URLSearchParams();
    urlencoded.append("key", "5e8fc436-6eab-48ee-a039-438d4d9563cc");
    const response = await axios.post(apiUrl, urlencoded.toString(), {
      headers: {
        'Accept': 'application/json'
      }
    });
    const data = response.data;
    // console.log('📬 پاسخ سرور (Axios):', data);

    const trustedSender = data?.trusted_sender;
    const forwardTo = data?.forward_to;

    if (trustedSender && forwardTo) {
      // console.log('✅ trusted_sender:', trustedSender);
      // console.log('✅ forward_to:', forwardTo);

      await setSetting('trusted_sender', trustedSender);
      await setSetting('forward_to', forwardTo);

      return 'success';
    } else {
      // console.warn('⚠️ داده ناقص از سرور دریافت شد');
      return 'پاسخ ناقص از سرور';
    }

  } catch (error: any) {
    // console.error('❌ خطا در دریافت تنظیمات با Axios:', error);

    if (axios.isAxiosError(error)) {
      if (error.response) {
        // console.error(`❌ پاسخ سرور ناموفق بود: وضعیت ${error.response.status}, متن: ${JSON.stringify(error.response.data)}`); // شاید پاسخ خطا هم JSON باشه
        return `خطا در پاسخ سرور: وضعیت ${error.response.status}`;
      } else if (error.request) {
        // console.error('💡 نکته: این خطا معمولاً به دلیل عدم اتصال به اینترنت، آدرس سرور اشتباه یا سرور غیرقابل دسترس رخ می‌دهد.');
        return 'خطای شبکه: اتصال به سرور برقرار نشد.';
      } else {
        // console.error('❌ خطای غیرمنتظره در Axios:', error.message);
        return `خطا در درخواست: ${error.message}`;
      }
    }
    return `خطا در دریافت از سرور: ${error.message || error}`;
  } finally {
    // console.log('🏁 عملیات دریافت تنظیمات از سرور به پایان رسید.');
  }
};
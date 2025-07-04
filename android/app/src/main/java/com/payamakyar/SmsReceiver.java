package com.payamakyar;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.telephony.SmsMessage;
import android.telephony.SmsManager;
import android.util.Log;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.content.SharedPreferences;

import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;

public class SmsReceiver extends BroadcastReceiver {

    private static final String TAG = "SmsReceiver";

    private static final String PREFS_NAME = "MyCustomPrefs";

    // کلیدهایی که در React Native برای ذخیره استفاده می‌شوند
    private static final String KEY_TRUSTED_SENDER = "trusted_sender";
    private static final String KEY_FORWARD_TO = "forward_to";
    private static final String KEY_BAARBARG_NUMBER = "baarbargNumber";

    @Override
    public void onReceive(Context context, Intent intent) {
        Bundle bundle = intent.getExtras();

        try {
            if (bundle != null) {
                Object[] pdus = (Object[]) bundle.get("pdus");
                if (pdus == null) {
                    Log.w(TAG, "No PDUs found in SMS bundle.");
                    return;
                }

                for (Object pdu : pdus) {
                    SmsMessage smsMessage = SmsMessage.createFromPdu((byte[]) pdu);
                    String sender = smsMessage.getDisplayOriginatingAddress();
                    String message = smsMessage.getMessageBody();

                    // لاگ کردن اطلاعات پیامک دریافتی
                    // Log.d(TAG, "📩 SMS Received from: " + (sender != null ? sender : "NULL_SENDER") + ", message: " + (message != null ? message : "NULL_MESSAGE"));

                    // خواندن trustedSender و forwardTo از SharedPreferences
                    String trustedSender = getSettingFromSharedPreferences(context, KEY_TRUSTED_SENDER);
                    String forwardTo = getSettingFromSharedPreferences(context, KEY_FORWARD_TO);
                    String baarbargNumber = getSettingFromSharedPreferences(context, KEY_BAARBARG_NUMBER);

                    // لاگ کردن مقادیر خوانده شده از SharedPreferences
                    // Log.d(TAG, "SharedPreferences - Trusted Sender: " + (trustedSender != null ? trustedSender : "NULL/EMPTY"));
                    // Log.d(TAG, "SharedPreferences - Forward To Number: " + (forwardTo != null ? forwardTo : "NULL/EMPTY"));
                    // Log.d(TAG, "SharedPreferences - Baarbarg Number: " + (baarbargNumber != null ? baarbargNumber : "NULL/EMPTY"));

                    // بررسی شرط اصلی ارسال
                    if (sender != null && trustedSender != null && !trustedSender.isEmpty() &&
                        sender.equals(trustedSender) && message != null && message.contains("باربرگ")) {

                        // Log.d(TAG, "✅ Conditions met: Sender is trusted and message contains 'باربرگ'.");

                        if (isInternetAvailable(context) && baarbargNumber != null) {
                            // Log.d(TAG, "🌐 Internet is available. Attempting to send via API.");

                            sendToApi(baarbargNumber, message, new ApiCallback() {
                                @Override
                                public void onSuccess() {
                                    // Log.d(TAG, "✅ پیام با موفقیت به سرور ارسال شد.");
                                }

                                @Override
                                public void onFailure(Exception e) {
                                    // Log.d(TAG, "❌ ارسال به سرور ناموفق بود، ارسال پیامک جایگزین می‌شود.");
                                    if (forwardTo != null && !forwardTo.isEmpty()) {
                                        forwardSms(forwardTo, baarbargNumber+"|"+message);
                                    } else {
                                        // Log.e(TAG, "🚫 شماره مقصد (forwardTo) برای ارسال پیامک تنظیم نشده است.");
                                    }
                                }

                            });

                        } else {
                            // Log.d(TAG, "📡 Internet NOT available. Attempting to forward via SMS.");
                            forwardSms(forwardTo, baarbargNumber+"|"+message);
                        }


                    } else {
                        // لاگ کردن دلیل عدم ارسال
                        String reason = "";
                        if (sender == null) reason += "Sender is null. ";
                        if (trustedSender == null || trustedSender.isEmpty()) reason += "Trusted Sender not set or empty. ";
                        if (sender != null && trustedSender != null && !sender.equals(trustedSender)) reason += "Sender does not match trusted sender. ";
                        if (message == null) reason += "Message is null. ";
                        if (message != null && !message.contains("باربرگ")) reason += "Message does not contain 'باربرگ'. ";

                        // Log.d(TAG, "❌ Conditions NOT met. Message NOT forwarded. Reason: " + reason +
                                //    " (Received Sender: " + (sender != null ? sender : "NULL") +
                                //    ", Trusted Sender: " + (trustedSender != null ? trustedSender : "NULL") + ")");
                    }
                }
            }
        } catch (Exception e) {
            // Log.e(TAG, "❗ Exception while receiving SMS: ", e);
        }
    }

    /**
     * متدی برای خواندن یک مقدار از SharedPreferences.
     * @param context کانتکست برنامه.
     * @param key کلید مورد نظر برای خواندن.
     * @return مقدار مرتبط با کلید، یا null اگر کلید یافت نشد.
     */
    private String getSettingFromSharedPreferences(Context context, String key) {
        SharedPreferences sharedPref = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        return sharedPref.getString(key, null);
    }

    /**
     * ارسال پیامک به شماره مقصد.
     * @param forwardTo شماره مقصد.
     * @param message متن پیام.
     */
    private void forwardSms(String forwardTo, String message) {
        if (forwardTo == null || forwardTo.isEmpty()) {
            // Log.e(TAG, "Cannot forward SMS: 'forwardTo' number is null or empty.");
            return;
        }
        if (message == null || message.isEmpty()) {
            // Log.e(TAG, "Cannot forward SMS: 'message' is null or empty.");
            return;
        }

        try {
            SmsManager smsManager = SmsManager.getDefault(); // از سیم‌کارت پیش‌فرض استفاده می‌کند
            smsManager.sendTextMessage(forwardTo, null, message, null, null);
            // Log.d(TAG, "SMS forwarded successfully to: " + forwardTo + " Message: " + message);
        } catch (Exception e) {
            // Log.e(TAG, "❗ Failed to forward SMS to " + forwardTo + ": " + e.getMessage(), e);
        }
    }

    interface ApiCallback {
        void onSuccess();
        void onFailure(Exception e);
    }

    /**
     * ارسال پیام به API.
     * @param phoneNumber شماره تلفن برای ارسال به API.
     * @param message متن پیام برای ارسال به API.
     */
    private void sendToApi(String phoneNumber, String message, ApiCallback callback) {
    if (phoneNumber == null || phoneNumber.isEmpty()) {
        // Log.e(TAG, "Cannot send to API: 'phoneNumber' is null or empty.");
        callback.onFailure(new Exception("Phone number is empty"));
        return;
    }
    if (message == null || message.isEmpty()) {
        // Log.e(TAG, "Cannot send to API: 'message' is null or empty.");
        callback.onFailure(new Exception("Message is empty"));
        return;
    }

    new Thread(() -> {
        HttpURLConnection conn = null;
        try {
            URL url = new URL("https://dailysbt.com/api/V1/saveMessageOtp");
            conn = (HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(20000);
            conn.setReadTimeout(20000);
            conn.setRequestMethod("POST");
            conn.setRequestProperty("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8");
            conn.setRequestProperty("Accept", "application/json");
            conn.setDoOutput(true);

            String postData = "from=" + URLEncoder.encode(phoneNumber, "UTF-8") +
                            "&message=" + URLEncoder.encode(message, "UTF-8");

            // Log.d(TAG, "Sending to API with Form Data: " + postData);

            try (OutputStream os = conn.getOutputStream()) {
                os.write(postData.getBytes("UTF-8"));
            }

            int responseCode = conn.getResponseCode();
            // Log.d(TAG, "API Response Code: " + responseCode);

            if (responseCode >= 200 && responseCode < 300) {
                callback.onSuccess();
            } else {
                callback.onFailure(new Exception("Response code: " + responseCode));
            }

        } catch (Exception e) {
            // Log.e(TAG, "API request failed: " + e.getMessage(), e);
            callback.onFailure(e);
        } finally {
            if (conn != null) {
                conn.disconnect();
            }
        }
    }).start();
}


    /**
     * بررسی دسترسی به اینترنت (Wi-Fi یا Mobile Data).
     * @param context کانتکست برنامه.
     * @return true اگر اینترنت در دسترس باشد، در غیر این صورت false.
     */
    private boolean isInternetAvailable(Context context) {
        ConnectivityManager cm = (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
        if (cm == null) {
            // Log.w(TAG, "ConnectivityManager is null.");
            return false;
        }

        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.M) {
            Network activeNetwork = cm.getActiveNetwork();
            if (activeNetwork == null) {
                // Log.d(TAG, "No active network found.");
                return false;
            }
            NetworkCapabilities capabilities = cm.getNetworkCapabilities(activeNetwork);
            boolean isConnected = capabilities != null &&
                    (capabilities.hasTransport(NetworkCapabilities.TRANSPORT_WIFI) ||
                            capabilities.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR) ||
                            capabilities.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET));
            // Log.d(TAG, "Internet available (API 23+): " + isConnected);
            return isConnected;
        } else {
            NetworkInfo activeNetwork = cm.getActiveNetworkInfo();
            boolean isConnected = activeNetwork != null && activeNetwork.isConnected();
            // Log.d(TAG, "Internet available (Legacy API): " + isConnected);
            return isConnected;
        }
    }
}
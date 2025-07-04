package com.payamakyar.MySharedPreferences;

import android.content.Context;
import android.content.SharedPreferences;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

public class SharedPreferencesModule extends ReactContextBaseJavaModule {

    private static final String PREFS_NAME = "MyCustomPrefs";

    SharedPreferencesModule(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() {
        return "MySharedPreferences"; // نامی که در JS از آن استفاده می‌کنید
    }

    @ReactMethod
    public void setString(String key, String value, Promise promise) {
        try {
            SharedPreferences sharedPref = getReactApplicationContext().getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            SharedPreferences.Editor editor = sharedPref.edit();
            editor.putString(key, value);
            editor.apply(); // ذخیره غیرهمزمان
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("SET_ERROR", "Failed to set string: " + e.getMessage());
        }
    }

    @ReactMethod
    public void getString(String key, Promise promise) {
        try {
            SharedPreferences sharedPref = getReactApplicationContext().getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            String value = sharedPref.getString(key, null);
            promise.resolve(value);
        } catch (Exception e) {
            promise.reject("GET_ERROR", "Failed to get string: " + e.getMessage());
        }
    }

    @ReactMethod
    public void removeString(String key, Promise promise) {
        try {
            SharedPreferences sharedPref = getReactApplicationContext().getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            SharedPreferences.Editor editor = sharedPref.edit();
            editor.remove(key);
            editor.apply();
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("REMOVE_ERROR", "Failed to remove string: " + e.getMessage());
        }
    }
}
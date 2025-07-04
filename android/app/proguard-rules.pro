# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:
# Keep React Native debug classes for inspector.
# This specifically addresses ClassNotFoundException for CxxInspectorPackagerConnection in release builds.
-keep public class com.facebook.react.devsupport.** { *; }
-keep public class com.facebook.react.devsupport.devsettings.** { *; }
-keep public class com.facebook.react.devsupport.interfaces.** { *; }

# You might also need these if other React Native components crash in release:
-keep class com.facebook.react.shell.** { *; }
-keep class com.facebook.react.modules.core.** { *; }
-keep class com.facebook.react.modules.debug.** { *; }

# For Native Modules that use reflection
-keep class com.facebook.react.bridge.NativeModule { *; }
-keep class com.facebook.react.uimanager.ViewManager { *; }

# If you have specific native modules (like your MySharedPreferences) that rely on reflection
# and are having issues, you might need to add keep rules for them too.
# Example for your module:
-keep class com.payamakyar.MySharedPreferences.** { *; }
import { Platform } from 'react-native';
import * as Device from 'expo-device';

// Native module concept - This would typically be implemented as a native module
// For Expo, we'll use the Device API which provides similar functionality
export const getDeviceOSVersion = (): string => {
  return `${Platform.OS} ${Device.osVersion || 'Unknown'}`;
};

export const getDeviceInfo = () => {
  return {
    osName: Platform.OS,
    osVersion: Device.osVersion,
    deviceName: Device.deviceName,
    deviceType: Device.deviceType,
    isDevice: Device.isDevice,
    brand: Device.brand,
    modelName: Device.modelName,
  };
};

// This is how you would implement a native module in a bare React Native project:
/*
// NativeModuleExample.java (Android)
public class NativeModuleExample extends ReactContextBaseJavaModule {
  @ReactMethod
  public void getOSVersion(Promise promise) {
    try {
      String version = Build.VERSION.RELEASE;
      promise.resolve(version);
    } catch (Exception e) {
      promise.reject("ERROR", e.getMessage());
    }
  }
}

// NativeModuleExample.m (iOS)
RCT_EXPORT_METHOD(getOSVersion:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  NSString *version = [[UIDevice currentDevice] systemVersion];
  resolve(version);
}
*/

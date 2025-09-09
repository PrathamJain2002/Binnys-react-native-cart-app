import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  TextInput,
} from 'react-native';
import { useAuthStore } from '../store/authStore';
import { getDeviceOSVersion, getDeviceInfo } from '../utils/deviceInfo';

const SettingsScreen: React.FC = () => {
  const { token, isAuthenticated, setToken, clearToken, loadToken } = useAuthStore();
  const [newToken, setNewToken] = useState('');
  const [deviceInfo, setDeviceInfo] = useState<any>(null);

  useEffect(() => {
    loadToken();
    setDeviceInfo(getDeviceInfo());
  }, [loadToken]);

  const handleSetToken = async () => {
    if (!newToken.trim()) {
      Alert.alert('Error', 'Please enter a token');
      return;
    }

    await setToken(newToken.trim());
    setNewToken('');
    Alert.alert('Success', 'Token saved securely!');
  };

  const handleClearToken = async () => {
    Alert.alert(
      'Clear Token',
      'Are you sure you want to clear the stored token?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearToken();
            Alert.alert('Success', 'Token cleared!');
          }
        }
      ]
    );
  };

  const handleGenerateToken = () => {
    const randomToken = Math.random().toString(36).substring(2) + Date.now().toString(36);
    setNewToken(randomToken);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Authentication</Text>
        
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status:</Text>
          <Text style={[styles.statusValue, { color: isAuthenticated ? '#4CAF50' : '#ff4444' }]}>
            {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
          </Text>
        </View>

        {token && (
          <View style={styles.tokenContainer}>
            <Text style={styles.tokenLabel}>Current Token:</Text>
            <Text style={styles.tokenValue} numberOfLines={2}>
              {token}
            </Text>
          </View>
        )}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Enter new token"
            value={newToken}
            onChangeText={setNewToken}
            multiline
          />
          <TouchableOpacity style={styles.generateButton} onPress={handleGenerateToken}>
            <Text style={styles.generateButtonText}>Generate</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.setButton} onPress={handleSetToken}>
            <Text style={styles.setButtonText}>Set Token</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.clearButton} onPress={handleClearToken}>
            <Text style={styles.clearButtonText}>Clear Token</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Device Information</Text>
        
        {deviceInfo && (
          <View style={styles.deviceInfoContainer}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>OS Version:</Text>
              <Text style={styles.infoValue}>{getDeviceOSVersion()}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Device Name:</Text>
              <Text style={styles.infoValue}>{deviceInfo.deviceName || 'Unknown'}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Device Type:</Text>
              <Text style={styles.infoValue}>{deviceInfo.deviceType || 'Unknown'}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Brand:</Text>
              <Text style={styles.infoValue}>{deviceInfo.brand || 'Unknown'}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Model:</Text>
              <Text style={styles.infoValue}>{deviceInfo.modelName || 'Unknown'}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Is Physical Device:</Text>
              <Text style={styles.infoValue}>{deviceInfo.isDevice ? 'Yes' : 'No'}</Text>
            </View>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>
          This app demonstrates various React Native features including:
        </Text>
        <Text style={styles.featureText}>• Optimized FlatList with 5000 items</Text>
        <Text style={styles.featureText}>• Global state management with Zustand</Text>
        <Text style={styles.featureText}>• Offline support with AsyncStorage</Text>
        <Text style={styles.featureText}>• Secure token storage</Text>
        <Text style={styles.featureText}>• Deep linking support</Text>
        <Text style={styles.featureText}>• Native module concepts</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  tokenContainer: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  tokenLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  tokenValue: {
    fontSize: 12,
    color: '#333',
    fontFamily: 'monospace',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    marginRight: 8,
    fontSize: 14,
  },
  generateButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 6,
    justifyContent: 'center',
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  setButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
  },
  setButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  clearButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  deviceInfoContainer: {
    marginTop: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    textAlign: 'right',
  },
  aboutText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
});

export default SettingsScreen;

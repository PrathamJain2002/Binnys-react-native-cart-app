import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { fetchUsersWithCache } from '../utils/offlineStorage';
import { User } from '../types';

type UserDetailsScreenRouteProp = RouteProp<RootStackParamList, 'UserDetails'>;

const UserDetailsScreen: React.FC = () => {
  const route = useRoute<UserDetailsScreenRouteProp>();
  const { userId } = route.params;
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUser = useCallback(async () => {
    try {
      setIsLoading(true);
      const users = await fetchUsersWithCache();
      const foundUser = users.find(u => u.id === userId);
      setUser(foundUser || null);
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const handleEmailPress = useCallback(() => {
    if (user?.email) {
      Linking.openURL(`mailto:${user.email}`);
    }
  }, [user?.email]);

  const handlePhonePress = useCallback(() => {
    if (user?.phone) {
      Linking.openURL(`tel:${user.phone}`);
    }
  }, [user?.phone]);

  const handleWebsitePress = useCallback(() => {
    if (user?.website) {
      const url = user.website.startsWith('http') ? user.website : `https://${user.website}`;
      Linking.openURL(url);
    }
  }, [user?.website]);

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading user details...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>User not found</Text>
        <Text style={styles.errorSubtext}>The requested user could not be loaded</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userUsername}>@{user.username}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        <TouchableOpacity style={styles.contactItem} onPress={handleEmailPress}>
          <Text style={styles.contactLabel}>Email:</Text>
          <Text style={styles.contactValue}>{user.email}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactItem} onPress={handlePhonePress}>
          <Text style={styles.contactLabel}>Phone:</Text>
          <Text style={styles.contactValue}>{user.phone}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactItem} onPress={handleWebsitePress}>
          <Text style={styles.contactLabel}>Website:</Text>
          <Text style={styles.contactValue}>{user.website}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Address</Text>
        <View style={styles.addressContainer}>
          <Text style={styles.addressText}>{user.address.street}</Text>
          <Text style={styles.addressText}>{user.address.suite}</Text>
          <Text style={styles.addressText}>
            {user.address.city}, {user.address.zipcode}
          </Text>
          <Text style={styles.coordinatesText}>
            📍 {user.address.geo.lat}, {user.address.geo.lng}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Company</Text>
        <View style={styles.companyContainer}>
          <Text style={styles.companyName}>{user.company.name}</Text>
          <Text style={styles.companyCatchPhrase}>"{user.company.catchPhrase}"</Text>
          <Text style={styles.companyBs}>{user.company.bs}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff4444',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userUsername: {
    fontSize: 16,
    color: '#666',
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
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 80,
  },
  contactValue: {
    fontSize: 14,
    color: '#007AFF',
    flex: 1,
  },
  addressContainer: {
    paddingVertical: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  coordinatesText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  companyContainer: {
    paddingVertical: 4,
  },
  companyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  companyCatchPhrase: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  companyBs: {
    fontSize: 12,
    color: '#888',
  },
});

export default UserDetailsScreen;

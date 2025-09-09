import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { fetchUsersWithCache, clearUsersCache } from '../utils/offlineStorage';
import { User } from '../types';

type UsersScreenNavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

const UsersScreen: React.FC = () => {
  const navigation = useNavigation<UsersScreenNavigationProp>();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  const loadUsers = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      const fetchedUsers = await fetchUsersWithCache();
      setUsers(fetchedUsers);
      setIsOffline(false);
    } catch (error) {
      console.error('Error loading users:', error);
      setIsOffline(true);
      Alert.alert(
        'Connection Error',
        'Unable to load users. Showing cached data if available.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleRefresh = useCallback(() => {
    loadUsers(true);
  }, [loadUsers]);

  const handleClearCache = useCallback(async () => {
    Alert.alert(
      'Clear Cache',
      'This will clear all cached user data. You will need an internet connection to reload users.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearUsersCache();
            setUsers([]);
            Alert.alert('Cache Cleared', 'User cache has been cleared.');
          }
        }
      ]
    );
  }, []);

  const handleUserPress = useCallback((userId: number) => {
    navigation.navigate('UserDetails', { userId });
  }, [navigation]);

  const renderUser = useCallback(({ item }: { item: User }) => (
    <UserItem user={item} onPress={handleUserPress} />
  ), [handleUserPress]);

  const keyExtractor = useCallback((item: User) => item.id.toString(), []);

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading users...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Users ({users.length})
          {isOffline && <Text style={styles.offlineText}> (Offline)</Text>}
        </Text>
        <TouchableOpacity onPress={handleClearCache} style={styles.clearButton}>
          <Text style={styles.clearButtonText}>Clear Cache</Text>
        </TouchableOpacity>
      </View>

      {users.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>No users available</Text>
          <Text style={styles.emptySubtext}>
            {isOffline ? 'Check your internet connection and try again' : 'Pull to refresh to load users'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={users}
          renderItem={renderUser}
          keyExtractor={keyExtractor}
          style={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={['#007AFF']}
              tintColor="#007AFF"
            />
          }
        />
      )}
    </View>
  );
};

interface UserItemProps {
  user: User;
  onPress: (userId: number) => void;
}

const UserItem: React.FC<UserItemProps> = React.memo(({ user, onPress }) => (
  <TouchableOpacity
    style={styles.userItem}
    onPress={() => onPress(user.id)}
  >
    <View style={styles.userInfo}>
      <Text style={styles.userName}>{user.name}</Text>
      <Text style={styles.userEmail}>{user.email}</Text>
      <Text style={styles.userCompany}>{user.company.name}</Text>
      <Text style={styles.userLocation}>
        📍 {user.address.city}, {user.address.zipcode}
      </Text>
    </View>
    <Text style={styles.chevron}>›</Text>
  </TouchableOpacity>
));

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  offlineText: {
    color: '#ff6b6b',
    fontSize: 14,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#ff4444',
    borderRadius: 6,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  userItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  userCompany: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 2,
  },
  userLocation: {
    fontSize: 12,
    color: '#888',
  },
  chevron: {
    fontSize: 20,
    color: '#ccc',
    alignSelf: 'center',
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
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default UsersScreen;

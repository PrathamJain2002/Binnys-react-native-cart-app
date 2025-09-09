import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// This demonstrates the fix for the buggy FlatList snippet
// Original buggy code:
// <FlatList data={data} renderItem={(item) => <Text>{item.title}</Text>} />

// Issues with the original code:
// 1. renderItem should destructure the parameter: ({ item }) => ...
// 2. Missing keyExtractor prop
// 3. Missing proper TypeScript typing

interface DataItem {
  id: number;
  title: string;
  description: string;
}

interface FixedFlatListExampleProps {
  data: DataItem[];
}

const FixedFlatListExample: React.FC<FixedFlatListExampleProps> = ({ data }) => {
  // Fixed renderItem with proper destructuring
  const renderItem = ({ item }: { item: DataItem }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  // Added keyExtractor for better performance
  const keyExtractor = (item: DataItem) => item.id.toString();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Fixed FlatList Example</Text>
      <FlatList
        data={data}
        renderItem={renderItem} // Fixed: proper destructuring
        keyExtractor={keyExtractor} // Fixed: added keyExtractor
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  list: {
    flex: 1,
  },
  item: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    marginVertical: 4,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
});

export default FixedFlatListExample;

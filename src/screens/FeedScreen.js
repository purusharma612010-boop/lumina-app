import React from 'react';
import { FlatList, StyleSheet, View, Text } from 'react-native';
import { posts } from '../data/mockData';
import PostCard from '../components/PostCard';
import { theme } from '../theme/theme';

const FeedScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Lumina</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.light.background, paddingTop: 50 },
  logo: { fontSize: 32, fontWeight: '800', paddingHorizontal: 16, marginBottom: 10, letterSpacing: -1 }
});

export default FeedScreen;
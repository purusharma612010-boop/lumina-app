import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { theme, accent } from '../theme/theme';

const PostCard = ({ post }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: post.user.avatar }} style={styles.avatar} contentFit="cover" />
        <View style={styles.headerInfo}>
          <Text style={styles.username}>{post.user.name}</Text>
          {post.location ? <Text style={styles.location}>{post.location}</Text> : null}
        </View>
      </View>
      <Image source={{ uri: post.image }} style={styles.image} contentFit="cover" transition={300} />
      <View style={styles.actions}>
        <TouchableOpacity style={styles.iconBtn}><Ionicons name="heart-outline" size={28} color={theme.light.text} /></TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}><Ionicons name="chatbubble-outline" size={28} color={theme.light.text} /></TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}><Ionicons name="paper-plane-outline" size={28} color={theme.light.text} /></TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn}><Ionicons name="bookmark-outline" size={28} color={theme.light.text} /></TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.likes}>{post.likes} likes</Text>
        <Text style={styles.caption}><Text style={styles.captionName}>{post.user.name} </Text>{post.caption}</Text>
        <Text style={styles.time}>{post.time}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { marginBottom: 30, backgroundColor: theme.light.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  headerInfo: { flex: 1 },
  username: { fontWeight: '700', fontSize: 14, color: theme.light.text },
  location: { fontSize: 12, color: theme.light.textSecondary, marginTop: 2 },
  image: { width: '100%', height: 450, borderRadius: 20 },
  actions: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginTop: 12 },
  iconBtn: { marginRight: 16, padding: 4 },
  saveBtn: { marginLeft: 'auto', padding: 4 },
  content: { paddingHorizontal: 16, marginTop: 8 },
  likes: { fontWeight: '700', fontSize: 14, marginBottom: 4 },
  caption: { fontSize: 14, lineHeight: 20 },
  captionName: { fontWeight: '700' },
  time: { fontSize: 12, color: theme.light.textSecondary, marginTop: 8 },
});

export default PostCard;
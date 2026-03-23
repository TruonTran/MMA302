// CE180610_Bui Tuan Huy 

import React, { useState, useCallback } from 'react'; // Dùng useCallback thay cho useEffect
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'; // Quan trọng
import { getMovies } from '../storage/movieStorage';

export default function StatisticsScreen() {
  const [total, setTotal] = useState(0);
  const [avg, setAvg] = useState(0);
  const [byGenre, setByGenre] = useState({});

  // SỬA: Dùng useFocusEffect để load lại data mỗi khi tab này được mở ra
  useFocusEffect(
    useCallback(() => {
      const loadStats = async () => {
        const movies = await getMovies();
        
        // Tính tổng số lượng
        setTotal(movies.length);

        // Tính trung bình rating (đã xử lý số thập phân)
        const average = movies.length 
          ? movies.reduce((s, m) => s + (Number(m.rating) || 0), 0) / movies.length 
          : 0;
        setAvg(average);

        // Thống kê theo thể loại
        const g = {};
        movies.forEach(m => {
          const genreName = m.genre || 'Unknown';
          g[genreName] = (g[genreName] || 0) + 1;
        });
        setByGenre(g);
      };

      loadStats();
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Phần thống kê tổng quát */}
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Collection Statistics</Text>
          <View style={styles.statRow}>
            <Text style={styles.label}>Total Movies:</Text>
            <Text style={styles.value}>{total}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.label}>Average Rating:</Text>
            <Text style={styles.value}>{avg.toFixed(1)}</Text> 
          </View>
        </View>

        {/* Phần thống kê theo thể loại */}
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Count by Genre</Text>
          {Object.keys(byGenre).length > 0 ? (
            Object.keys(byGenre).map(k => (
              <View key={k} style={styles.genreRow}>
                <Text style={styles.genreName}>{k}</Text>
                <Text style={styles.genreCount}>{byGenre[k]}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No data available</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Giữ nguyên Stylesheet của bạn...
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F9FD' },
  container: { flex: 1, padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
  },
  cardHeader: { fontSize: 18, fontWeight: 'bold', color: '#000', marginBottom: 15 },
  statRow: { flexDirection: 'row', marginBottom: 8, alignItems: 'center' },
  label: { fontSize: 16, color: '#8E8E93', marginRight: 8 },
  value: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  genreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F9F9F9',
  },
  genreName: { fontSize: 16, color: '#333' },
  genreCount: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  emptyText: { textAlign: 'center', color: '#8E8E93', marginTop: 10 }
});
// CE180610_Bui Tuan Huy

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/commonStyles';

const MovieCard = ({ movie, onPress }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Watched':
        return colors.watched;
      case 'Favorite':
        return colors.favorite;
      default:
        return colors.toWatch;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Watched':
        return 'checkmark-circle';
      case 'Favorite':
        return 'heart';
      case 'To Watch':
        return 'time';
      default:
        return 'film';
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardContent}>
        {/* Poster */}
        <View style={styles.posterContainer}>
          {movie.poster_uri ? (
            <Image source={{ uri: movie.poster_uri }} style={styles.poster} />
          ) : (
            <View style={styles.posterPlaceholder}>
              <Ionicons
                name="film-outline"
                size={40}
                color={colors.textSecondary}
              />
            </View>
          )}
        </View>

        {/* Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {movie.title}
          </Text>

          <View style={styles.detailRow}>
            <Ionicons
              name="pricetag-outline"
              size={14}
              color={colors.accent}
            />
            <Text style={styles.category}>{movie.category}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={colors.textSecondary}
            />
            <Text style={styles.year}>{movie.release_year}</Text>
          </View>
        </View>

        {/* Status */}
        <View style={styles.statusContainer}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(movie.status) },
            ]}
          >
            <Ionicons
              name={getStatusIcon(movie.status)}
              size={16}
              color="#fff"
            />
            <Text style={styles.statusText}>{movie.status}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({

card: {
backgroundColor: colors.surface,
borderRadius: 12,
marginHorizontal: 16,
marginVertical: 8,
elevation: 3,
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.3,
shadowRadius: 4,
overflow: 'hidden',
},
cardContent: {
flexDirection: 'row',
padding: 12,
},
posterContainer: {
width: 80,
height: 120,
borderRadius: 8,
overflow: 'hidden',
marginRight: 12,
},
poster: {
width: '100%',
height: '100%',
resizeMode: 'cover',
},
posterPlaceholder: {
width: '100%',
height: '100%',
backgroundColor: colors.background,
justifyContent: 'center',
alignItems: 'center',
},
infoContainer: {
flex: 1,
justifyContent: 'center',
},
title: {
fontSize: 18,
fontWeight: 'bold',
color: colors.textPrimary,
marginBottom: 8,
},
detailRow: {
flexDirection: 'row',
alignItems: 'center',
marginTop: 4,

},
category: {
fontSize: 14,
color: colors.accent,
marginLeft: 6,
fontWeight: '600',
},
year: {
fontSize: 14,
color: colors.textSecondary,
marginLeft: 6,
},
statusContainer: {
justifyContent: 'center',
alignItems: 'flex-end',
},
statusBadge: {
flexDirection: 'row',
paddingVertical: 6,
paddingHorizontal: 10,
borderRadius: 12,
alignItems: 'center',
},
statusText: {
color: '#FFFFFF',
fontSize: 11,
fontWeight: '600',
marginLeft: 4,
},
});

export default MovieCard;

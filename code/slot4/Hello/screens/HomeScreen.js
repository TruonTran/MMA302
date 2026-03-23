import { View, ScrollView, StyleSheet } from 'react-native';
import ProfileCard from '../components/ProfileCard';

import { profiles } from '../data/profiles';
const HomeScreen = () => {
    return (
        <ScrollView style={styles.container}>
            {profiles.map(profile => (
                <ProfileCard key={profile.id} {...profile} />
            ))}
        </ScrollView>
    );
};
const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#f2f2f2',
        flex: 1,
    },
});
export default HomeScreen; 
import { SectionList, ActivityIndicator, View, Text } from 'react-native';
import { useEffect, useState } from 'react';
import { fetchNewsByCategory, fetchMoreNews } from '../services/newsApi';
import NewsItem from '../components/NewsItem';
import SectionHeader from '../components/SectionHeader';
import { CATEGORIES } from '../constants/categories';

export default function HomeScreen() {
  const [sections, setSections] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [pageMap, setPageMap] = useState({});
  const [loadingMore, setLoadingMore] = useState(false);

  const loadNews = async () => {
    const data = await fetchNewsByCategory();
    setSections(data);

    const initPage = {};
    CATEGORIES.forEach((c) => (initPage[c] = 1));
    setPageMap(initPage);
  };

  const loadMore = async (category) => {
    if (loadingMore) return;
    setLoadingMore(true);

    const nextPage = (pageMap[category] || 1) + 1;
    const more = await fetchMoreNews(category, nextPage);

    setSections((prev) =>
      prev.map((section) =>
        section.title.toLowerCase() === category
          ? { ...section, data: [...section.data, ...more] }
          : section
      )
    );

    setPageMap((prev) => ({ ...prev, [category]: nextPage }));
    setLoadingMore(false);
  };

  useEffect(() => {
    loadNews();
  }, []);

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item, index) => item.url + index}
      renderItem={({ item }) => <NewsItem article={item} />}
      renderSectionHeader={({ section }) => (
        <SectionHeader title={section.title} />
      )}
      refreshing={refreshing}
      onRefresh={async () => {
        setRefreshing(true);
        await loadNews();
        setRefreshing(false);
      }}
      onEndReachedThreshold={0.4}
      onEndReached={() => {
        if (sections.length === 0) return;
        const last = sections[sections.length - 1].title.toLowerCase();
        loadMore(last);
      }}
      ListEmptyComponent={
        <View style={{ padding: 20 }}>
          <Text>Không có dữ liệu.</Text>
        </View>
      }
      ListFooterComponent={
        loadingMore ? <ActivityIndicator style={{ margin: 16 }} /> : null
      }
    />
  );
}

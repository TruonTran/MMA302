import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import OrigamiCard from "../components/OrigamiCard";
import { getOrigami } from "../services/api";
/*
 Home screen
 fetch data
 sort theo foldingTime giảm dần
*/

export default function HomeScreen({ navigation }) {

    const [data, setData] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {

        const res = await getOrigami();

        const sorted = res.sort(
            (a, b) => b.foldingTime - a.foldingTime
        );

        setData(sorted);
    };

    return (

        <View>

            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <OrigamiCard item={item} navigation={navigation} />
                )}
            />

        </View>
    );
}
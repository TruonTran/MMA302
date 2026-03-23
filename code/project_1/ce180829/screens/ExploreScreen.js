import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import OrigamiCard from "../components/OrigamiCard";
import { getOrigami } from "../services/api";

/*
 explore screen
 filter theo điều kiện đề
*/

export default function ExploreScreen({ navigation }) {

    const [data, setData] = useState([]);

    useEffect(() => {
        load();
    }, []);

    const load = async () => {

        const res = await getOrigami();

        const filtered = res
            .filter((item) => item.designer !== "Traditional")
            .filter((item) => item.foldingTime >= 5 && item.foldingTime <= 360)
            .filter((item) => !item.colors.includes("Green"))
            .sort((a, b) => {

                if (a.progress === b.progress) {
                    return b.modelName.localeCompare(a.modelName);
                }

                return a.progress - b.progress;
            });

        setData(filtered);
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
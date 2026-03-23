import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import OrigamiCard from "../components/OrigamiCard";

/*
 hiển thị favorite list
*/

export default function FavoriteScreen({ navigation }) {

    const [data, setData] = useState([]);

    useEffect(() => {
        loadFav();
    }, []);

    const loadFav = async () => {

        const fav = await AsyncStorage.getItem("favorites");

        if (fav) {
            setData(JSON.parse(fav));
        }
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
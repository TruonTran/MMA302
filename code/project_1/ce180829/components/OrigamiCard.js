import React from "react";
import { Text, Image, TouchableOpacity } from "react-native";

/*
 component hiển thị mỗi origami item
*/

export default function OrigamiCard({ item, navigation }) {

    const progress = Number(item.progress || 0);

    return (
        <TouchableOpacity
            onPress={() => navigation.navigate("Detail", { item })}
            style={{ margin: 10 }}
        >

            <Image
                source={{ uri: item.imageUri }}
                style={{ height: 150, borderRadius: 10 }}
            />

            <Text>{item.modelName}</Text>

            <Text>Progress: {(progress * 100).toFixed(0)}%</Text>

        </TouchableOpacity>
    );
}
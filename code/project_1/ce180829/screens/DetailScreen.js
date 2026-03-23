import React from "react";
import { View, Text, Image } from "react-native";
import { formatTime } from "../utils/formatTime";

/*
 hiển thị toàn bộ thông tin model
*/

export default function DetailScreen({ route }) {

    const { item } = route.params;

    return (

        <View style={{ padding: 20 }}>

            <Image
                source={{ uri: item.imageUri }}
                style={{ height: 200 }}
            />

            <Text>Name: {item.modelName}</Text>

            <Text>
                Progress: {(item.progress * 100).toFixed(0)}%
            </Text>

            <Text>Difficulty: {item.difficulty}</Text>

            <Text>
                Folding Time: {formatTime(item.foldingTime)}
            </Text>

            <Text>Designer: {item.designer}</Text>

            <Text>
                Type: {item.isSingleSheet ? "Single Sheet" : "Modular"}
            </Text>

        </View>
    );
}
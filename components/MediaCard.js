import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { IMAGE_BASE } from "../config";

export default function MediaCard({ item, onPressDetails }) {
  const title = item.title || item.name;
  const subtitle = item.release_date || item.first_air_date || "";
  const poster = item.poster_path ? `${IMAGE_BASE}${item.poster_path}` : null;

  return (
    <View style={{ flexDirection: "row", padding: 8, borderBottomWidth: 1 }}>
      {poster ? (
        <Image source={{ uri: poster }} style={{ width: 80, height: 120, marginRight: 8 }} />
      ) : (
        <View style={{ width: 80, height: 120, marginRight: 8, backgroundColor: "#ddd" }} />
      )}
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>{title}</Text>
        <Text>{subtitle}</Text>
        <Text numberOfLines={3} style={{ marginTop: 6 }}>
          {item.overview ? item.overview.slice(0, 120) + (item.overview.length > 120 ? "..." : "") : "No overview"}
        </Text>
        <TouchableOpacity onPress={() => onPressDetails(item)} style={{ marginTop: 8 }}>
          <Text style={{ color: "blue" }}>More details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

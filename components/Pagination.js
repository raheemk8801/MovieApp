import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function Pagination({ page = 1, totalPages = 1, onChangePage }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "center", padding: 12 }}>
      {[1, 2].map((p) => (
        <TouchableOpacity
          key={p}
          onPress={() => onChangePage(p)}
          style={{
            marginHorizontal: 8,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 6,
            borderWidth: p === page ? 1 : 0,
          }}
        >
          <Text style={{ fontWeight: p === page ? "bold" : "normal" }}>{p}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

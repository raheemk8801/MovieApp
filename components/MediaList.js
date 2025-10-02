import React from "react";
import { View, FlatList, Text } from "react-native";
import MediaCard from "./MediaCard";
import Pagination from "./Pagination";

export default function MediaList({ data = [], onPressDetails, page, totalPages, onChangePage }) {
  if (!data || data.length === 0) {
    return <Text style={{ padding: 16 }}>No results found.</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MediaCard item={item} onPressDetails={onPressDetails} />}
      />
      <Pagination page={page} totalPages={totalPages} onChangePage={onChangePage} />
    </View>
  );
}


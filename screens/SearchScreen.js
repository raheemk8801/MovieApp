import React, { useState } from "react";
import { View, TextInput, Button, Text, ActivityIndicator } from "react-native";
import { Picker } from "@react-native-picker/picker";
import api from "../utils/api";
import MediaList from "../components/MediaList";

const SEARCH_TYPES = [
  { label: "Movie", value: "movie" },
  { label: "Multi", value: "multi" },
  { label: "TV", value: "tv" },
];

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("movie");
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false); 

  const search = async (pageToFetch = 1) => {
    setTouched(true);
    if (!query.trim()) {
      setData([]);
      return;
    }
    setLoading(true);
    try {
      const res = await api.get(`/search/${type}`, { params: { query: query.trim(), page: pageToFetch } });
      setData(res.data.results);
      setTotalPages(res.data.total_pages || 1);
    } catch (err) {
      console.error(err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const onPressDetails = (item) => {
    const mediaType = item.media_type || (type === "movie" ? "movie" : type === "tv" ? "tv" : "movie");
    navigation.navigate("Show", { id: item.id, mediaType });
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={{ marginBottom: 6 }}>Search</Text>
      <TextInput
        placeholder="Enter search term (required)"
        value={query}
        onChangeText={(t) => setQuery(t)}
        onFocus={() => setTouched(true)}
        style={{ borderWidth: 1, padding: 8, borderRadius: 6, marginBottom: 8 }}
      />
      <View style={{ borderWidth: 1, borderRadius: 6, marginBottom: 8 }}>
        <Picker selectedValue={type} onValueChange={(v) => setType(v)}>
          {SEARCH_TYPES.map((it) => (
            <Picker.Item key={it.value} label={it.label} value={it.value} />
          ))}
        </Picker>
      </View>
      <Button title="Search" onPress={() => { setPage(1); search(1); }} />
      {touched && !query.trim() ? (
        <Text style={{ marginTop: 12, color: "gray" }}>Please enter a search query to start searching.</Text>
      ) : loading ? (
        <ActivityIndicator style={{ marginTop: 12 }} />
      ) : (
        <MediaList data={data} onPressDetails={onPressDetails} page={page} totalPages={totalPages} onChangePage={(p) => { setPage(p); search(p); }} />
      )}
    </View>
  );
}

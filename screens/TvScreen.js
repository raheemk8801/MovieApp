import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import api from "../utils/api";
import SubtypePicker from "../components/SubtypePicker";
import MediaList from "../components/MediaList";

const TV_TYPES = [
  { label: "Airing Today", value: "airing_today" },
  { label: "On The Air", value: "on_the_air" },
  { label: "Popular", value: "popular" },
  { label: "Top Rated", value: "top_rated" },
];

export default function TVScreen({ navigation }) {
  const [type, setType] = useState("airing_today");
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchTV = async (selectedType = type, pageToFetch = page) => {
    setLoading(true);
    try {
      const res = await api.get(`/tv/${selectedType}`, { params: { page: pageToFetch } });
      setData(res.data.results);
      setTotalPages(res.data.total_pages || 1);
    } catch (err) {
      console.error(err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchTV(type, 1);
  }, [type]);

  useEffect(() => {
    fetchTV(type, page);
  }, [page]);

  const onPressDetails = (item) => {
    navigation.navigate("Show", { id: item.id, mediaType: "tv" });
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <SubtypePicker value={type} onChange={setType} items={TV_TYPES} label="Select TV subtype" />
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 12 }} />
      ) : (
        <MediaList data={data} onPressDetails={onPressDetails} page={page} totalPages={totalPages} onChangePage={(p) => setPage(p)} />
      )}
    </View>
  );
}

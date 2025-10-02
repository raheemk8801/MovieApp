import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import api from "../utils/api";
import SubtypePicker from "../components/SubtypePicker";
import MediaList from "../components/MediaList";

const MOVIE_TYPES = [
  { label: "Now Playing", value: "now_playing" },
  { label: "Popular", value: "popular" },
  { label: "Top Rated", value: "top_rated" },
  { label: "Upcoming", value: "upcoming" },
];

export default function MoviesScreen({ navigation }) {
  const [type, setType] = useState("now_playing");
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchMovies = async (selectedType = type, pageToFetch = page) => {
    setLoading(true);
    try {
      const res = await api.get(`/movie/${selectedType}`, { params: { page: pageToFetch } });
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
    fetchMovies(type, 1);
  }, [type]);

  useEffect(() => {
    fetchMovies(type, page);
  }, [page]);

  const onPressDetails = (item) => {
    navigation.navigate("Show", { id: item.id, mediaType: "movie" });
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <SubtypePicker value={type} onChange={setType} items={MOVIE_TYPES} label="Select movie subtype" />
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 12 }} />
      ) : (
        <MediaList
          data={data}
          onPressDetails={onPressDetails}
          page={page}
          totalPages={totalPages}
          onChangePage={(p) => setPage(p)}
        />
      )}
    </View>
  );
}

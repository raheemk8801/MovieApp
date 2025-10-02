import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, ActivityIndicator } from "react-native";
import api from "../utils/api";
import { IMAGE_BASE } from "../config";

export default function ShowScreen({ route }) {
  const { id, mediaType } = route.params; 
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const path = mediaType === "tv" ? `/tv/${id}` : `/movie/${id}`;
        const res = await api.get(path);
        setDetails(res.data);
      } catch (err) {
        console.error(err);
        setDetails(null);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, mediaType]);

  if (loading) return <ActivityIndicator style={{ marginTop: 24 }} />;
  if (!details) return <Text style={{ padding: 12 }}>Details not available.</Text>;

  const title = details.title || details.name;
  const poster = details.poster_path ? `${IMAGE_BASE}${details.poster_path}` : null;

  return (
    <ScrollView contentContainerStyle={{ padding: 12 }}>
      {poster ? <Image source={{ uri: poster }} style={{ width: "100%", height: 400 }} /> : null}
      <Text style={{ fontSize: 24, fontWeight: "bold", marginVertical: 8 }}>{title}</Text>
      <Text style={{ color: "gray" }}>{details.tagline}</Text>
      <Text style={{ marginTop: 12 }}>{details.overview}</Text>

      <View style={{ marginTop: 12 }}>
        <Text>Release date: {details.release_date || details.first_air_date || "N/A"}</Text>
        <Text>Rating: {details.vote_average} ({details.vote_count} votes)</Text>
        {/* Add any other fields you like */}
      </View>
    </ScrollView>
  );
}

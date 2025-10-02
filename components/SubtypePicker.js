import React from "react";
import { View, Text } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function SubtypePicker({ value, onChange, items = [], label }) {
  return (
    <View style={{ marginVertical: 8 }}>
      <Text style={{ marginBottom: 4 }}>{label}</Text>
      <View style={{ borderWidth: 1, borderRadius: 6 }}>
        <Picker selectedValue={value} onValueChange={onChange}>
          {items.map((it) => (
            <Picker.Item key={it.value} label={it.label} value={it.value} />
          ))}
        </Picker>
      </View>
    </View>
  );
}

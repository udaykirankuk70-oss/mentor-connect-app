import { View, Text, Switch, ScrollView } from "react-native";
import { Calendar } from "react-native-calendars";
import { useState } from "react";
import { availability, bookedSlots } from "./store";

export default function Admin() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // LOCAL STATE (IMPORTANT)
  const [localAvailability, setLocalAvailability] = useState({
    ...availability,
  });

  const toggleAvailability = () => {
    if (!selectedDate) return;

    const updated = {
      ...localAvailability,
      [selectedDate]: !localAvailability[selectedDate],
    };

    setLocalAvailability(updated);

    // sync back to shared store
    availability[selectedDate] = updated[selectedDate];
  };

  const markedDates: any = {};

  Object.keys(localAvailability).forEach((d) => {
    if (localAvailability[d]) {
      markedDates[d] = { marked: true, dotColor: "#4CAF50" };
    }
  });

  if (selectedDate) {
    markedDates[selectedDate] = {
      selected: true,
      selectedColor: "#4CAF50",
    };
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F5F7FA" }}>
      <View style={{ padding: 16 }}>

        <Text style={{ fontSize: 22, fontWeight: "600" }}>
          Availability
        </Text>

        <Calendar
          onDayPress={(d) => setSelectedDate(d.dateString)}
          markedDates={markedDates}
        />

        {selectedDate && (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              padding: 16,
              borderRadius: 12,
              marginTop: 12,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 16 }}>
              {selectedDate}
            </Text>

            <Switch
              value={!!localAvailability[selectedDate]}
              onValueChange={toggleAvailability}
            />
          </View>
        )}

        <Text
          style={{
            fontSize: 22,
            fontWeight: "600",
            marginTop: 24,
          }}
        >
          Booked Slots
        </Text>

        {bookedSlots.length === 0 && (
          <Text style={{ color: "#6B7280" }}>
            No bookings yet
          </Text>
        )}

        {bookedSlots.map((b, i) => (
          <View
            key={i}
            style={{
              backgroundColor: "#FFFFFF",
              padding: 12,
              borderRadius: 10,
              marginTop: 8,
            }}
          >
            <Text>{b.date}</Text>
            <Text>{b.time}</Text>
            <Text>{b.user}</Text>
          </View>
        ))}

      </View>
    </ScrollView>
  );
}

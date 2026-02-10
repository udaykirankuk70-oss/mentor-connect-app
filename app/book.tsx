import { View, Text, Pressable, ScrollView, Alert } from "react-native";
import { Calendar } from "react-native-calendars";
import { useState } from "react";
import { availability, bookedSlots } from "./store";

const slots: string[] = [];
for (let h = 10; h < 18; h++) {
  slots.push(`${h}:00`);
  slots.push(`${h}:30`);
}

export default function Book() {
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const markedDates: any = {};

  Object.keys(availability).forEach((d) => {
    if (availability[d]) {
      markedDates[d] = {
        marked: true,
        dotColor: "#4CAF50",
      };
    }
  });

  if (date) {
    markedDates[date] = {
      selected: true,
      selectedColor: "#2196F3",
    };
  }

  const confirmSlot = () => {
    if (!date || !slot) return;

    bookedSlots.push({
      date,
      time: slot,
      user: "Student A",
    });

    setConfirmed(true);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F5F7FA" }}>
      <View style={{ padding: 16 }}>

        <Text style={{ fontSize: 22, fontWeight: "600" }}>
          Select Date
        </Text>

        <Calendar
          onDayPress={(d) => {
            if (!availability[d.dateString]) {
              Alert.alert("Mentor not available on this date");
              return;
            }
            setDate(d.dateString);
            setSlot(null);
            setConfirmed(false);
          }}
          markedDates={markedDates}
        />

        {date && (
          <>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
                marginTop: 20,
              }}
            >
              Select Time Slot
            </Text>

            {slots.map((s) => (
              <Pressable
                key={s}
                onPress={() => setSlot(s)}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  marginVertical: 6,
                  backgroundColor:
                    slot === s ? "#2196F3" : "#FFFFFF",
                }}
              >
                <Text
                  style={{
                    color: slot === s ? "#FFFFFF" : "#000000",
                  }}
                >
                  {s}
                </Text>
              </Pressable>
            ))}
          </>
        )}

        {slot && !confirmed && (
          <Pressable
            onPress={confirmSlot}
            style={{
              marginTop: 24,
              padding: 14,
              borderRadius: 12,
              backgroundColor: "#4CAF50",
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                textAlign: "center",
                fontSize: 16,
                fontWeight: "600",
              }}
            >
              Confirm Slot
            </Text>
          </Pressable>
        )}

        {confirmed && (
          <View
            style={{
              marginTop: 24,
              padding: 16,
              borderRadius: 12,
              backgroundColor: "#E8F5E9",
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600" }}>
              ✅ Slot Confirmed
            </Text>
            <Text>Date: {date}</Text>
            <Text>Time: {slot}</Text>
          </View>
        )}

      </View>
    </ScrollView>
  );
}

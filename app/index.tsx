import PostHead from "@/components/PostHead";
import Stories from "@/components/Stories";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
export default function Index() {
  const [isDark, setIsDark] = useState(true);
  return (
    <ScrollView style={isDark ? styles.dark : styles.light}>
      <View>
        <TouchableOpacity
          onPress={() => {
            return setIsDark(!isDark);
          }}
        >
          <Text style={{ color: "white" }}>DarkMode</Text>
        </TouchableOpacity>
        {/* Put button here */}
      </View>

      <Stories />
      <PostHead />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  dark: {
    backgroundColor: "black",
  },
  light: {
    backgroundColor: "white",
  },
});

import storiesArray from "@/data/stories";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import YourStory from "./YourStory";

const Stories = () => {
  return (
    <View style={{ flexDirection: "row" }}>
      <YourStory />
      <ScrollView style={styles.viewStyle} horizontal>
        {storiesArray.map((story) => {
          return (
            <View style={styles.viewStyle}>
              <Image style={styles.imageStyle} source={{ uri: story.image }} />
              <Text style={styles.textStyle}>{story.name}</Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default Stories;

const styles = StyleSheet.create({
  viewStyle: {
    padding: 10,
    gap: 5,
  },
  imageStyle: {
    borderRadius: 50,
    height: 100,
    width: 100,
  },
  textStyle: {
    textAlign: "center",
    color: "white",
  },
});

import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
const YourStory = () => {
  return (
    <View style={styles.viewStyle}>
      <TouchableOpacity>
        <Image
          style={styles.imageStyle}
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Default_pfp.svg/2048px-Default_pfp.svg.png",
          }}
        />
      </TouchableOpacity>
      <Text style={styles.textStyle}>Your story</Text>
    </View>
  );
};

export default YourStory;

const styles = StyleSheet.create({
  viewStyle: {
    padding: 10,
    gap: 5,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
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

import React from "react";
import { Image, StyleSheet, View } from "react-native";

const Footer = () => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      <Image style={{ height: 30, width: 30 }} source={{ uri: "" }} />
      <Image style={{ height: 30, width: 30 }} source={{ uri: "" }} />
      <Image style={{ height: 30, width: 30 }} source={{ uri: "" }} />
      <Image style={{ height: 30, width: 30 }} source={{ uri: "" }} />
      <Image style={{ height: 30, width: 30 }} source={{ uri: "" }} />
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({});

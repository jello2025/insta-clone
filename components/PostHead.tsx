import posts from "@/data/posts";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const PostHead = () => {
  return (
    <ScrollView contentContainerStyle={{ alignItems: "center", padding: 20 }}>
      <View>
        {posts.map((post, index) => {
          return (
            <View
              key={index}
              style={{
                justifyContent: "center",
                alignItems: "center",

                marginBottom: 20,
                padding: 10,
                borderRadius: 10,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: 300,
                  marginTop: 10,
                }}
              >
                <View style={[styles.column, { width: 100 }]}>
                  <View
                    style={[
                      styles.row,
                      { width: 300 },
                      { justifyContent: "space-between" },
                    ]}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <View>
                        <Image
                          source={{
                            uri: "https://images.vexels.com/media/users/3/147101/isolated/preview/b4a49d4b864c74bb73de63f080ad7930-instagram-profile-button.png",
                          }}
                          style={{ width: 40, height: 40 }}
                        />
                      </View>
                      <Text style={{ color: "white", fontWeight: "bold" }}>
                        {post.user}
                      </Text>
                      <Text style={{ color: "white" }}>{post.time}</Text>
                    </View>
                    <Text style={{ color: "white", fontSize: 20 }}>...</Text>
                  </View>
                  <View style={{ marginTop: 10 }}>
                    <Image
                      style={{ height: 300, width: 300 }}
                      source={{ uri: post.image }}
                    />
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>
      <View style={styles.row}>
        <View>
          <Image
            style={{
              height: 30,
              width: 30,
            }}
            source={{
              uri: "https://www.flaticon.com/free-icon/heart_1077035?term=instagram+like&page=1&position=1&origin=search&related_id=1077035",
            }}
          />

          <Image source={require("../assets/images/chat.png")} />
          <Image />
        </View>
        <View>
          <Image />
        </View>
      </View>
    </ScrollView>
  );
};

export default PostHead;

const styles = StyleSheet.create({
  row: {
    display: "flex",
    flexDirection: "row",
  },
  column: {
    display: "flex",
    flexDirection: "column",
  },
});

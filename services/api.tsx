import { View, Text, Image, TouchableOpacity, Linking, ScrollView, Dimensions, FlatList } from "react-native";
import React from "react";

// Get screen width for responsive card width
const screenWidth = Dimensions.get("window").width;
const cardMargin = 16;
const numColumns = 3;
const cardWidth = (screenWidth - (numColumns + 1) * cardMargin) / numColumns;

const books = [
  {
    title: "So Good They Can’t Ignore You",
    image: require("../assets/images/icon.png"),
    author: "Vishal Rathod",
    year: "2002",
    link: "https://example.com/book-link",
  },
  {
    title: "Atomic Habits: An Easy & Proven Way to Build Good Habits & Break Bad Ones",
    image: require("../assets/images/icon.png"),
    author: "James Clear",
    year: "2018",
    link: "https://example.com/book-link",
  },
  {
    title: "Deep Work: Rules for Focused Success in a Distracted World",
    image: require("../assets/images/icon.png"),
    author: "Cal Newport",
    year: "2016",
    link: "https://example.com/book-link",
  },
  {
    title: "Another Book Example",
    image: require("../assets/images/icon.png"),
    author: "Author Name",
    year: "2020",
    link: "https://example.com/book-link",
  },
];

const Api = () => {
  return (
    <ScrollView className="bg-gray-100 p-4">
      <Text className="text-3xl font-bold text-center text-indigo-700 mb-4">Book Collection</Text>
      <FlatList
        data={books}
        numColumns={numColumns}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View
            className="bg-white rounded-xl p-4 mb-6 items-center shadow-lg"
            style={{
              width: cardWidth,
              height: 320, // Fixed height for consistent card size
              elevation: 10, // Shadow for depth
            }}
          >
            {/* Image */}
            <Image
              source={item.image}
              className="w-32 h-48 rounded-lg mb-4"
              resizeMode="cover"
              accessibilityLabel={item.title}
              style={{ borderRadius: 10 }}
            />
            {/* Title with ellipsis */}
            <Text
              className="text-lg font-semibold text-gray-800 text-center mb-2"
              numberOfLines={2}
              ellipsizeMode="tail"
              style={{ fontWeight: '500' }}
            >
              {item.title}
            </Text>
            <Text className="text-sm text-gray-600 text-center mb-1">{item.author}</Text>
            <Text className="text-xs text-gray-400 text-center mb-2">{item.year}</Text>
            <TouchableOpacity
              onPress={() => Linking.openURL(item.link)}
              className="bg-indigo-600 px-4 py-2 rounded-md"
              style={{ width: "100%" }}
              activeOpacity={0.7}
            >
              <Text className="text-white text-sm font-semibold text-center">
                Read More
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </ScrollView>
  );
};

export default Api;

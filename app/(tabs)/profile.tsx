import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import React from "react";

const Profile = () => {
  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-indigo-600 h-40 rounded-b-3xl items-center justify-center">
        <Text className="text-white text-2xl font-bold">My Profile</Text>
      </View>

      {/* Avatar + Name */}
      <View className="items-center -mt-12">
        <Image
          source={{
            uri: "https://i.pravatar.cc/150?img=12",
          }}
          className="w-24 h-24 rounded-full border-4 border-white shadow-md"
        />
        <Text className="mt-3 text-lg font-semibold text-gray-900">
          Vishnu Rathod
        </Text>
        <Text className="text-gray-500">Book Enthusiast</Text>
      </View>

      {/* Stats */}
      <View className="flex-row justify-around mt-6 px-4">
        <View className="items-center">
          <Text className="text-xl font-bold text-indigo-600">24</Text>
          <Text className="text-gray-500">Books Read</Text>
        </View>
        <View className="items-center">
          <Text className="text-xl font-bold text-indigo-600">10</Text>
          <Text className="text-gray-500">Favorites</Text>
        </View>
        <View className="items-center">
          <Text className="text-xl font-bold text-indigo-600">5</Text>
          <Text className="text-gray-500">Wishlist</Text>
        </View>
      </View>

      {/* Actions */}
      <View className="mt-8 px-6 space-y-4">
        <TouchableOpacity className="bg-indigo-600 py-3 rounded-xl shadow">
          <Text className="text-white text-center font-semibold">Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-gray-200 py-3 rounded-xl">
          <Text className="text-gray-700 text-center font-semibold">Settings</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Profile;

import "../../global.css";
import { Text, View, ScrollView } from "react-native";
import Api from "../../services/api";

export default function App() {
  return (
    <View className="flex-1 bg-white px-4 pt-12">
      {/* Header Section */}
      <View className="items-center mb-8">
        <Text className="text-3xl font-extrabold text-indigo-600">
          Welcome to MindSpring!
        </Text>
        <Text className="text-base text-gray-600 mt-2">
          How are you today?
        </Text>
      </View>

      {/* Body Section */}
      <ScrollView
        className="flex-1 bg-gray-50 rounded-2xl shadow-md p-4"
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <Text className="text-lg font-semibold text-gray-800 mb-2">
          Home Page
        </Text>
        <Text className="text-gray-600 leading-relaxed mb-4">
          This is our home page with styling and referral content. 
          Explore the API data below:
        </Text>

        {/* API Component */}
        <Api />
      </ScrollView>
    </View>
  );
}

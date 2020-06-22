import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Header from "../components/Header";
import { fontFamily } from "../utils/constants";

export default ({ navigation }) => {
  const onBack = () => {
    navigation.goBack();
  };
  return (
    <>
      <Header
        style={{ flex: 0.7 }}
        imageStyle={{ height: 80 }}
        logoStyle={{ top: -50 }}
        showLogo
      />
      <View
        style={{
          flex: 1,
          paddingHorizontal: 30,
        }}
      >
        <Text
          style={{
            fontFamily: fontFamily.goboldBold,
            fontSize: 20,
            paddingBottom: 20,
            textAlign: "center",
            alignSelf: "center",
          }}
        >
          MOMENTANEAMENTE
        </Text>
        <Text
          style={{
            fontFamily: fontFamily.fontanaLight,
            fontSize: 15,
            textAlign: "center",
            alignSelf: "center",
          }}
        >
          NO DISPONIBLE
        </Text>
        <TouchableOpacity onPress={onBack} style={{ alignSelf: "center" }}>
          <Text
            style={{
              marginTop: 20,
              fontFamily: fontFamily.fontanaLight,
              fontSize: 10,
              textAlign: "center",
              alignSelf: "center",
            }}
          >
            VOLVER
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

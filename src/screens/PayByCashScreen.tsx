import { useMutation } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React from "react";
import { Text, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import Header from "../components/Header";
import { fontFamily } from "../utils/constants";

const RESET_CART = gql`
  mutation ResetCart {
    resetCart @client
  }
`;

export default ({ navigation }) => {
  const [resetCart] = useMutation(RESET_CART);
  const onBack = () => {
    resetCart();
    navigation.navigate("HomeScreen");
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
          GRACIAS POR TU COMPRA
        </Text>
        <Text
          style={{
            fontFamily: fontFamily.fontanaLight,
            fontSize: 15,
            textAlign: "center",
            alignSelf: "center",
          }}
        >
          Retirá tu pedido con el código impreso en el ticket. Podrás abonarlo
          al momento del retiro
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

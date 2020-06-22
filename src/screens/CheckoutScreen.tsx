import { useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { TextInput, TouchableOpacity } from "react-native-gesture-handler";
import Cart from "../components/Cart";
import Header from "../components/Header";
import { commonStyles, fontFamily } from "../utils/constants";

import { CartItem } from "types";

type CartItemData = {
  cartItems: CartItem[];
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flex: 2,
    width: Dimensions.get("window").width,
  },
  label: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 14,
  },
  input: {
    borderWidth: 0.3,
    borderColor: "black",
    borderRadius: 5,
  },
  payTypeWrapper: {
    borderRadius: 10,
    paddingRight: 20,
  },
  payType: {
    width: 100,
    height: 100,
    borderRadius: 5,
  },
});

const GET_CART_ITEMS = gql`
  {
    cartItems @client {
      id
      qty
      description
      cookedState
      bread
      addons
      price
      seasoningIds
      seasonings
      fries
      drink
      dessert
    }
  }
`;

export default ({ navigation }) => {
  const { loading: loadingCartItems, data: cartItemsData } = useQuery<
    CartItemData
  >(GET_CART_ITEMS);
  const onCashPress = () => {
    navigation.navigate("PayByCashScreen");
  };
  const onCardPress = () => {
    navigation.navigate("PayByCardScreen");
  };
  const onQRPress = () => {
    navigation.navigate("PayByQRScreen");
  };

  if (loadingCartItems) {
    return <ActivityIndicator />;
  }
  return (
    <View style={[{ flex: 1 }]}>
      <Header
        style={{ flex: 0.7 }}
        imageStyle={{ height: 80 }}
        logoStyle={{ top: -50 }}
        showLogo
      />
      <Text
        style={{
          fontFamily: fontFamily.goboldBold,
          fontSize: 30,
          alignSelf: "flex-end",
          marginRight: 80,
          marginTop: -130,
        }}
      >
        TU PEDIDO
      </Text>
      <>
        <View
          style={{
            marginTop: 30,
            backgroundColor: "#d5d5d5",
            height: 3,
            width: Dimensions.get("window").width,
          }}
        />
        <Image
          style={{
            width: Dimensions.get("window").width,
            height: 3,
          }}
          source={require("../../assets/imgs/header.jpg")}
        />
      </>
      <>
        <Cart
          viewStyle={{
            flex: 0.25,
            paddingHorizontal: commonStyles.commonHPadding,
            marginTop: 15,
            marginBottom: 10,
          }}
          cartItems={cartItemsData.cartItems}
          showDelButton
        />
      </>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          flex: 0.3,
          paddingLeft: commonStyles.commonHPadding,
        }}
      >
        <View style={{ paddingRight: 10 }}>
          <Text style={styles.label}>COMENTARIOS</Text>
          <TextInput style={[styles.input, { width: 240, height: 60 }]} />
        </View>
        <View>
          <Text style={[styles.label, { marginTop: -35 }]}>IDENTIFICADOR</Text>
          <TextInput style={[styles.input, { width: 100, height: 25 }]} />
        </View>
      </View>
      <View style={{ flex: 0.6, paddingLeft: commonStyles.commonHPadding }}>
        <Text style={[{ paddingBottom: 10 }, styles.label]}>
          CÓMO QUERÉS PAGAR TU PEDIDO?
        </Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            paddingLeft: 10,
          }}
        >
          <TouchableOpacity style={styles.payTypeWrapper} onPress={onCashPress}>
            <Image
              source={require("../../assets/imgs/cash.png")}
              style={styles.payType}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.payTypeWrapper} onPress={onCardPress}>
            <Image
              source={require("../../assets/imgs/cards.png")}
              style={[
                styles.payType,
                { borderWidth: 0.3, borderColor: "black" },
              ]}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.payTypeWrapper} onPress={onQRPress}>
            <Image
              source={require("../../assets/imgs/mercadopago.png")}
              style={styles.payType}
            />
          </TouchableOpacity>
        </View>
      </View>
      <>
        <View
          style={{
            marginTop: 30,
            backgroundColor: "#d5d5d5",
            height: 3,
            width: Dimensions.get("window").width,
          }}
        />
        <Image
          style={{ width: Dimensions.get("window").width, height: 8 }}
          source={require("../../assets/imgs/header.jpg")}
        />
      </>
    </View>
  );
};

import { useMutation, useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import Header from "../components/Header";
import { colors, fontFamily, mercadoPagoQRUrl } from "../utils/constants";
import {
  cancelMercadoPagoQROrder,
  // createMercadoPagoQROrder,
} from "../utils/functions";

const styles = StyleSheet.create({
  instructions: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 15,
    textAlign: "center",
    alignSelf: "center",
    paddingBottom: 10,
  },
  buttons: {
    flexDirection: "row",
    flex: 0.5,
    marginTop: 10,
  },
  cancel: {
    backgroundColor: "#3f0913",
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
    color: "white",
    borderBottomLeftRadius: 5,
    borderTopLeftRadius: 5,
    textAlign: "center",
    justifyContent: "center",
    paddingVertical: 5,
    width: 80,
  },
  paycash: {
    width: 135,
    backgroundColor: colors.backgroundSelected,
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
    color: "white",
    borderBottomRightRadius: 5,
    borderTopRightRadius: 5,
    textAlign: "center",
    justifyContent: "center",
    paddingVertical: 5,
    paddingHorizontal: 30,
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
const RESET_CART = gql`
  mutation ResetCart {
    resetCart @client
  }
`;

export default ({ navigation }) => {
  const [resetCart] = useMutation(RESET_CART);
  const [orderCreated, setOrderCreated] = useState(false);
  const { loading: loadingCartItems, data: cartItemsData } = useQuery(
    GET_CART_ITEMS
  );
  const resetOrder = () => {
    resetCart();
    navigation.navigate("HomeScreen");
  };
  const payByCash = async () => {
    await cancelMercadoPagoQROrder();
    navigation.navigate("PayByCashScreen");
  };
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const total = cartItemsData.cartItems.reduce(
        (acc, curr) => acc + curr.qty * curr.price,
        0
      );
      Alert.alert("MercadoPago", `Pago realizado por $${total}!`, [
        { text: "Ok", onPress: () => resetOrder() },
      ]);
    }, 7000);

    const createOrder = async () => {
      try {
        if (cartItemsData.cartItems.length) {
          setOrderCreated(true);
          // const result = await createMercadoPagoQROrder(cartItemsData.cartItems)
          // if (result.id) {
          //   setOrderCreated(true)
          // }
        }
      } catch (error) {
        Alert.alert(
          "Error al conectarse con mercado pago. Por favor intentar de nuevo"
        );
      }
    };

    createOrder();
    return () => {
      clearTimeout(timeoutId);
    };
  }, [cartItemsData]);

  if (loadingCartItems || !orderCreated) {
    return <ActivityIndicator />;
  }
  return (
    <>
      <Header
        style={{ flex: 0.7 }}
        imageStyle={{ height: 80 }}
        logoStyle={{ top: -50 }}
        showLogo
      />
      <Text
        style={{
          fontFamily: fontFamily.goboldBold,
          fontSize: 20,
          alignSelf: "flex-end",
          marginRight: 40,
          marginTop: -180,
        }}
      >
        PAGA TU PEDIDO CON QR
      </Text>
      <View
        style={{
          flex: 1,
          marginTop: 100,
          paddingHorizontal: 40,
        }}
      >
        <Text style={styles.instructions}>
          1) Abrí la APP de Mercadopago en tu teléfono. {"\n"}
          2) Seleccioná la opción “PAGA CON QR”.
        </Text>
        <Text style={styles.instructions}>
          3) Escaneá nuestro identificador con la app:
        </Text>
        <Image
          style={{
            width: 90,
            height: 90,
            alignSelf: "center",
            marginBottom: 10,
          }}
          source={{ uri: mercadoPagoQRUrl }}
        />
        <Text style={styles.instructions}>
          4) Seguí las instrucciones en la app y esperá la validación de nuestro
          sistema (una vez hecho el pago se emitirá automaticamente el
          comprobante de retiro)
        </Text>

        <View style={{ alignSelf: "center" }}>
          <Text
            style={{
              marginTop: 20,
              fontFamily: fontFamily.fontanaLight,
              fontSize: 10,
              textAlign: "center",
              alignSelf: "center",
            }}
          >
            Sino también podés...
          </Text>
          <View style={styles.buttons}>
            <TouchableOpacity style={{ flex: 1 }} onPress={resetOrder}>
              <Text style={styles.cancel}>CANCELAR PEDIDO</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ flex: 1 }} onPress={payByCash}>
              <Text style={styles.paycash}>PAGAR EN EFVO AL RETIRAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
};

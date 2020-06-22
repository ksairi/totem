import { useMutation } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React, { useCallback } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  StyleProp,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { commonStyles, fontFamily } from "../utils/constants";

import type { CartItem } from "types";

export type Props = {
  cartItems: CartItem[];
  clearCategorySelected?: () => void;
  dimOpacity?: boolean;
  showDelButton?: boolean;
  showCheckoutButtons?: boolean;
  viewStyle: StyleProp<ViewStyle>;
  goToCheckout?: () => void;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    paddingBottom: 10,
  },
  cartItemContainer: { flexDirection: "row" },
  description: {
    width: 100,
    flexWrap: "wrap",
  },
  fixWidth: {
    width: 200,
    flexWrap: "wrap",
  },
  cartItemDetails: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
  },
  leftRounded: {
    borderBottomLeftRadius: 5,
    borderTopLeftRadius: 5,
  },
  rightRounded: {
    borderBottomRightRadius: 5,
    borderTopRightRadius: 5,
  },
  productDetails: {},
});

const UPDATE_CART_ITEM_QTY = gql`
  mutation UpdateCartItem(
    $id: Int!
    $qty: Int!
    $description: string
    $cookedState: string
    $price: string
    $breadId: string
    $bread: string
    $seasoningIds: string
    $addonIds: string
    $addons: string
    $friesId: string
    $friesAddonId: string
    $drinkId: string
    $drinkSizeId: string
    $drink: string
    $dessertId: string
    $dessert: string
    $__typename: string
  ) {
    updateCartItem(
      id: $id
      qty: $qty
      description: $description
      cookedState: $cookedState
      price: $price
      breadId: $breadId
      bread: $bread
      seasoningIds: $seasoningIds
      seasonings: $seasonings
      addonIds: $addonIds
      addons: $addons
      friesId: $friesId
      fries: $fries
      friesAddonId: $friesAddonId
      drinkId: $drinkId
      drinkSizeId: $drinkSizeId
      drink: $drink
      dessertId: $dessertId
      dessert: $dessert
      __typename: $__typename
    ) @client
  }
`;
const REMOVE_CART_ITEM = gql`
  mutation RemoveCartItem($id: Int!) {
    removeCartItem(id: $id) @client
  }
`;

const RESET_CART = gql`
  mutation ResetCart {
    resetCart @client
  }
`;

export default (props: Props) => {
  const [updateCartItem] = useMutation(UPDATE_CART_ITEM_QTY);
  const [removeCartItem] = useMutation(REMOVE_CART_ITEM);
  const [resetCart] = useMutation(RESET_CART);
  const updateCartItemCallback = useCallback(
    (cartItem) => () => {
      updateCartItem({
        variables: {
          id: cartItem.id,
          qty: cartItem.qty,
          description: cartItem.description,
          cookedState: cartItem.cookedState,
          price: cartItem.price,
          breadId: cartItem.breadId,
          bread: cartItem.bread,
          seasoningIds: cartItem.seasoningIds,
          seasonings: cartItem.seasonings,
          addonIds: cartItem.addonIds,
          addons: cartItem.addons,
          friesId: cartItem.friesId,
          fries: cartItem.fries,
          friesAddonId: cartItem.friesAddonId,
          drinkId: cartItem.drinkId,
          drinkSizeId: cartItem.drinkSizeId,
          drink: cartItem.drink,
          dessertId: cartItem.dessertId,
          dessert: cartItem.dessert,
          __typename: cartItem.__typename,
        },
      });
    },
    []
  );
  const removeCartIemCallback = useCallback(
    (id) => () => {
      removeCartItem({ variables: { id } });
    },
    []
  );
  const totalCart = props.cartItems.reduce(
    (acc, curr) => acc + curr.price * curr.qty,
    0
  );
  const resetCartCallback = useCallback(() => {
    resetCart();
    props.clearCategorySelected();
  }, []);

  return (
    <View
      style={[
        styles.container,
        props.viewStyle,
        props.dimOpacity ? commonStyles.dimpOpacity : null,
      ]}
    >
      <ScrollView style={{ flex: 3, marginRight: 5 }}>
        {props.cartItems &&
          props.cartItems.map((cartItem) => (
            <View key={cartItem.id}>
              <View
                key={cartItem.id}
                style={[
                  styles.cartItemContainer,
                  props.showDelButton ? { paddingBottom: 5 } : null,
                ]}
              >
                {cartItem.qty && (
                  <TouchableOpacity
                    onPress={updateCartItemCallback({
                      ...cartItem,
                      qty: cartItem.qty - 1,
                    })}
                  >
                    <Image
                      style={{ width: 15, height: 15, marginTop: 2 }}
                      source={require("../../assets/imgs/buttonMinus.png")}
                    />
                  </TouchableOpacity>
                )}

                <Text
                  style={{
                    paddingHorizontal: 5,
                    fontFamily: fontFamily.goboldBold,
                    fontSize: 12,
                  }}
                >
                  {cartItem.qty}
                </Text>
                <TouchableOpacity
                  onPress={updateCartItemCallback({
                    ...cartItem,
                    qty: cartItem.qty + 1,
                  })}
                >
                  <Image
                    style={{
                      width: 15,
                      height: 15,
                      marginRight: 10,
                      marginTop: 2,
                    }}
                    source={require("../../assets/imgs/buttonPlus.png")}
                  />
                </TouchableOpacity>
                <View style={{ flexDirection: "row", width: 130 }}>
                  <Text style={[styles.cartItemDetails, styles.description]}>
                    {cartItem.description ||
                      cartItem.fries ||
                      cartItem.drink ||
                      cartItem.dessert}
                  </Text>
                  <Text> </Text>
                  <Text style={styles.cartItemDetails}>
                    (${cartItem.price * cartItem.qty})
                  </Text>
                </View>
                <TouchableOpacity onPress={removeCartIemCallback(cartItem.id)}>
                  {props.showDelButton ? (
                    <Text
                      style={[
                        {
                          marginLeft: 20,
                          color: "white",
                          backgroundColor: "red",
                          padding: 5,
                          textAlign: "center",
                          borderRadius: 5,
                          fontFamily: fontFamily.goboldBold,
                          fontSize: 8,
                        },
                      ]}
                    >
                      ELIMINAR
                    </Text>
                  ) : (
                    <Text
                      style={[
                        {
                          marginLeft: 20,
                          color: "red",
                        },
                        styles.cartItemDetails,
                      ]}
                    >
                      X
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
              <View style={styles.productDetails}>
                {cartItem.cookedState && (
                  <Text style={[styles.cartItemDetails, styles.fixWidth]}>
                    COCCION: {cartItem.cookedState}
                  </Text>
                )}
                {cartItem.bread && (
                  <Text style={[styles.cartItemDetails, styles.fixWidth]}>
                    PAN: {cartItem.bread}
                  </Text>
                )}
                {cartItem.seasonings && (
                  <Text style={[styles.cartItemDetails, styles.fixWidth]}>
                    ADEREZOS(S): {cartItem.seasonings}
                  </Text>
                )}
                {cartItem.addons && (
                  <Text style={[styles.cartItemDetails, styles.fixWidth]}>
                    AGREGADO(S): {cartItem.addons}
                  </Text>
                )}
              </View>
            </View>
          ))}
      </ScrollView>
      <View
        style={{
          flex: 0.3,
        }}
      >
        <Text
          style={{
            fontFamily: fontFamily.goboldBold,
            fontSize: 20,
          }}
        >
          = ${totalCart}
        </Text>
        {props.showCheckoutButtons && (
          <View style={{ flexDirection: "row", left: -30, marginTop: 10 }}>
            <TouchableOpacity onPress={resetCartCallback}>
              <Image
                style={[{ width: 50, height: 30 }, styles.leftRounded]}
                source={require("../../assets/imgs/cancelCart.png")}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={props.goToCheckout}>
              <Image
                style={[{ width: 70, height: 30 }, styles.rightRounded]}
                source={require("../../assets/imgs/payCart.png")}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

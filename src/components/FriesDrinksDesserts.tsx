import { useMutation } from "@apollo/react-hooks";
import React, { useCallback, useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Desserts from "../components/Desserts";
import Drinks from "../components/Drinks";
import Fries from "../components/Fries";
import { colors, commonStyles, fontFamily } from "../utils/constants";
import { ADD_PRODUCT_TO_CART } from "../utils/gql";

const styles = StyleSheet.create({
  buttons: {
    flexDirection: "row",
    flex: 0.7,
  },
  addMore: {
    backgroundColor: "#3f0913",
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
    color: "white",
    borderBottomLeftRadius: 10,
    textAlign: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  finish: {
    backgroundColor: colors.backgroundSelected,
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
    color: "white",
    borderBottomRightRadius: 10,
    textAlign: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
});

export default (props) => {
  const [addCartItem] = useMutation(ADD_PRODUCT_TO_CART);

  const [selectedFries, setSelectedFries] = useState({
    fries: { id: null, description: null, price: null },
    addon: { id: null, description: null, price: null },
  });
  const [selectedDrink, setSelectedDrink] = useState({
    type: { id: null, bebidas: [] },
    drink: { id: null, description: null, price: null, tamanios: [] },
    size: { id: null, description: null, price: null },
  });
  const [selectedDessert, setSelectedDessert] = useState(null);
  const [loading, setLoading] = useState(false);

  const hideModal = useCallback(() => {
    props.onCancelFDD();
  }, []);
  const takeToCart = useCallback(async () => {
    setLoading(true);
    if (selectedFries.fries.id) {
      await addCartItem({
        variables: {
          friesId: selectedFries.fries.id,
          friesAddonId: selectedFries.addon.id,
          fries: selectedFries.fries.description.concat(
            selectedFries.addon.id
              ? ` (${selectedFries.addon.description}) `
              : ""
          ),
          qty: 1,
          price: parseFloat(
            selectedFries.fries.price +
              (selectedFries.addon.price ? selectedFries.addon.price : 0)
          ),
        },
      });
    }

    if (selectedDrink.drink.id) {
      await addCartItem({
        variables: {
          drinkId: selectedDrink.drink.id,
          drinkSizeId: selectedDrink.size.id,
          drink: selectedDrink.drink.description
            .concat(" en ")
            .concat(selectedDrink.size.description),
          qty: 1,
          price: parseFloat(
            selectedDrink.drink.price || selectedDrink.size.price
          ),
        },
      });
    }

    if (selectedDessert) {
      await addCartItem({
        variables: {
          dessertId: selectedDessert.id,
          dessert: selectedDessert.description,
          qty: 1,
          price: parseFloat(selectedDessert.price),
        },
      });
    }
    setLoading(false);
    props.onCancelFDD();
  }, [selectedFries, selectedDrink, selectedDessert]);
  return (
    <Modal animationType="slide" transparent={true} visible={props.visible}>
      <View style={[commonStyles.modal]}>
        <Fries
          setSelectedFries={setSelectedFries}
          selectedFries={selectedFries}
        />
        <Drinks
          setSelectedDrink={setSelectedDrink}
          selectedDrink={selectedDrink}
        />
        <Desserts
          setSelectedDessert={setSelectedDessert}
          selectedDessert={selectedDessert}
        />
        <View style={styles.buttons}>
          <TouchableOpacity style={{ flex: 1 }} onPress={hideModal}>
            <Text style={styles.addMore}>Agregar algo mas</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1 }} onPress={takeToCart}>
            <Text style={styles.finish}>
              {loading ? "Finalizando Pedido" : "Finalizar pedido"} &gt;&gt;&gt;
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

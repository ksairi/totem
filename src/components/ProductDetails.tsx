import { useMutation } from "@apollo/react-hooks";
import React, { useCallback, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ProductDetailItem from "../components/ProductDetailItem";
import { commonStyles, fontFamily } from "../utils/constants";
import { isANumber } from "../utils/functions";
import { ADD_PRODUCT_TO_CART } from "../utils/gql";

const styles = StyleSheet.create({
  detailsContainer: {
    paddingVertical: 10,
  },

  priceText: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 11,
  },
  descriptionText: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 13,
    textAlign: "center",
    paddingTop: 10,
    width: 100,
    flexWrap: "wrap",
  },
  priceBackground: {
    height: 32,
    width: 47,
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  buttonsContainer: {
    flexDirection: "row",
  },
  backContainer: {
    flex: 1,
    backgroundColor: "#efc33e",
    borderBottomLeftRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 30,
  },
  continueContainer: {
    flex: 2,
    backgroundColor: "#3f0913",
    borderBottomRightRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 30,
  },
  back: { fontFamily: fontFamily.goboldBold, color: "white", fontSize: 16 },
  continue: { fontFamily: fontFamily.goboldBold, color: "white", fontSize: 16 },
});

export default (props) => {
  const [addCartItem] = useMutation(ADD_PRODUCT_TO_CART);

  const [details, setDetails] = useState({
    cookedState: null,
    breadId: null,
    bread: null,
    addonIds: null,
    addons: null,
    seasoningIds: null,
    seasonings: null,
  });
  const cancelCallback = useCallback(() => {
    props.onCancelProductDetails();
  }, []);

  const continueCallback = useCallback(() => {
    addCartItem({
      variables: {
        productId: props.productId,
        description: props.productDescription,
        cookedState: details.cookedState && details.cookedState.description,
        breadId: details.bread && details.bread.id,
        bread: details.bread && details.bread.description,
        seasoningsId: details.seasonings && details.seasonings,
        seasonings: details.seasonings && details.seasonings.description,
        addons: details.addons && details.addons.description,
        qty: 1,
        price:
          props.productPrice +
          (details &&
            Object.values(details).reduce(
              (acc: number, curr) =>
                curr && isANumber(curr.price)
                  ? acc + parseFloat(curr.price)
                  : 0,
              0
            )),
      },
    });

    props.onContinueProductDetails();
  }, [details]);

  const {
    descripcion,
    tiposCocciones,
    tiposPanes,
    aderezos,
    agregados,
  } = props.product;

  const getModalHeight = useCallback(() => {
    const qtyProductDetails = [
      tiposCocciones,
      tiposPanes,
      aderezos,
      agregados,
    ].filter((detail) => detail.length).length;
    return qtyProductDetails * 130;
  }, []);
  const onItemSelectedCallback = useCallback(
    (productDetailId, ids, description, price) => {
      setDetails((prevDetails) => {
        let detailsCopy = {
          cookedState: null,
          breadId: null,
          bread: null,
          addonIds: null,
          addons: null,
          seasoningIds: null,
          seasonings: null,
        };
        if (prevDetails) {
          detailsCopy = { ...prevDetails };
        }
        const newDetails = {
          ...detailsCopy,
          [productDetailId]: {
            id: ids,
            description,
            price,
            __typename: productDetailId,
          },
        };
        return newDetails;
      });
    },
    []
  );

  return (
    <Modal animationType="slide" transparent={true} visible={props.visible}>
      <View style={[commonStyles.modal, { height: getModalHeight() }]}>
        <ScrollView style={[props.style]}>
          {tiposCocciones && tiposCocciones.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key="cookedState"
                productDetailId="cookedState"
                priceStyle={{}}
                itemsStyle={{}}
                items={tiposCocciones}
                title={`Cómo querés la cocción de tu ${descripcion}? `}
                image={require("../../assets/imgs/imgTCocciones.png")}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{ width: 40, height: 41 }}
              />
            </View>
          )}
          {tiposPanes.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key="bread"
                productDetailId="bread"
                priceStyle={{}}
                itemsStyle={{}}
                items={tiposPanes}
                title="Qué tipo de pan querés en tu pedido?"
                image={require("../../assets/imgs/imgTPanes.png")}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{ width: 48, height: 44 }}
              />
            </View>
          )}
          {aderezos.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                multiselect
                key="seasonings"
                productDetailId="seasonings"
                priceStyle={{}}
                itemsStyle={{}}
                items={aderezos}
                free
                title="Querés ponerle un aderezo?"
                image={require("../../assets/imgs/imgAderezos.png")}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{ width: 40, height: 54 }}
                none="Sin Aderezo"
              />
            </View>
          )}
          {agregados.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                multiselect
                key="addons"
                productDetailId="addons"
                priceStyle={{ fontSize: 8 }}
                itemsStyle={{}}
                items={agregados}
                title="Querés sumar algún agregado?"
                image={require("../../assets/imgs/imgAgregados.png")}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{
                  width: 43,
                  height: 44,
                }}
              />
            </View>
          )}
        </ScrollView>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            onPress={cancelCallback}
            style={[styles.backContainer]}
          >
            <Text style={styles.back}>VOLVER</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={continueCallback}
            style={[styles.continueContainer]}
          >
            <Text style={styles.continue}>CONTINUAR &gt;</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

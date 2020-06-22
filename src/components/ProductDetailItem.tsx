import React, { useCallback, useState } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { fontFamily } from "../utils/constants";
import { isANumber } from "../utils/functions";

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    flexDirection: "row",
    flexWrap: "wrap",
    paddingLeft: 15,
  },

  titleContainer: {
    flexDirection: "row",
  },
  title: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
    alignSelf: "center",
  },
  free: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 9,
    color: "#5d1215",
    paddingLeft: 5,
    alignSelf: "center",
  },
  itemsContainer: {
    flexDirection: "row",
    width: Dimensions.get("window").width * 0.57,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  itemContainer: {
    paddingTop: 10,
    paddingLeft: 10,
    alignItems: "center",
  },

  priceText: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 11,
  },
  productImage: {},
  descriptionText: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 13,
    textAlign: "center",
    paddingTop: 10,
    width: 100,
    flexWrap: "wrap",
  },
  selected: {
    color: "black",
  },
  description: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
    textAlign: "center",
    color: "#414445",
  },
  price: {
    color: "#5d1215",
    fontSize: 10,
    fontFamily: fontFamily.goboldBold,
    textAlign: "right",
    marginTop: -3,
    marginLeft: 5,
  },
});

export default (props) => {
  const [selected, setSelected] = useState([]);
  const addProductDetailCallback = useCallback(
    (item) => () => {
      let newSelected = [];
      // tslint:disable-next-line: no-shadowed-variable
      setSelected((prevSelected) => {
        if (props.multiselect) {
          const itemFound = prevSelected.find(
            (selectedItem) => selectedItem.id === item.id
          );
          newSelected = itemFound
            ? prevSelected.filter(
                (selectedItem) => selectedItem.id !== itemFound.id
              )
            : props.none &&
              (item.descripcion.toUpperCase() === props.none.toUpperCase() ||
                (prevSelected.length > 0 &&
                  prevSelected[0].descripcion.toUpperCase() ===
                    props.none.toUpperCase()))
            ? [item]
            : [...prevSelected, item];
        } else {
          newSelected = [item];
        }
        props.onItemSelected(
          props.productDetailId,
          // tslint:disable-next-line: no-shadowed-variable
          newSelected.map((item) => item.id).join(","),
          // tslint:disable-next-line: no-shadowed-variable
          newSelected.map((item) => item.descripcion).toString(),
          newSelected.reduce(
            (acc, curr) => (isANumber(curr.precio) ? acc + curr.precio : 0),
            0
          )
        );
        return newSelected;
      });
    },
    [selected]
  );
  const isSelected = useCallback(
    (item) => selected.find((selectedItem) => selectedItem.id === item.id),
    [selected]
  );
  return (
    <View style={[styles.container]}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{props.title}</Text>
        {props.free && <Text style={styles.free}>SIN COSTO</Text>}
      </View>
      <View style={{ flexDirection: "row" }}>
        <View style={styles.itemsContainer}>
          {props.items.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={addProductDetailCallback(item)}
              style={[styles.itemContainer]}
            >
              <View>
                <Text
                  style={[
                    styles.description,
                    isSelected(item) ? styles.selected : null,
                  ]}
                >
                  {item.descripcion}
                </Text>
                {isSelected(item) && (
                  <View
                    style={{
                      backgroundColor: "#5d1215",
                      height: 2,
                      width: item.descripcion.length * 3,
                      alignSelf: "center",
                      marginBottom: 2,
                    }}
                  />
                )}
                {item.precio && (
                  <Text style={[styles.price, props.priceStyle]}>
                    +${item.precio}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <Image
          style={[styles.productImage, props.productImageStyle]}
          source={props.image}
        />
      </View>
    </View>
  );
};

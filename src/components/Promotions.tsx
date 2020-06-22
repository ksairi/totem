import React, { useCallback } from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { getImageUrl } from "../utils/functions";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  promotionContainer: { marginRight: 5 },
});

export default (props) => {
  const imgStyle = useCallback(
    (imagesQty) => ({
      width: Dimensions.get("window").width / imagesQty,
      height: 100,
    }),
    []
  );
  return (
    <View style={[styles.container, props.style]}>
      {props.data.map((promocion) => (
        <TouchableOpacity
          key={promocion.id}
          style={[styles.promotionContainer]}
        >
          <Image
            style={[imgStyle(props.data.length)]}
            source={{
              uri: getImageUrl(promocion.id, promocion.descripcion, "png"),
            }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

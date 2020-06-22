import Constants from "expo-constants";
import React from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  View,
} from "react-native";
import { commonStyles } from "../utils/constants";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Constants.statusBarHeight,
  },
});

export default (props) => (
  <View
    style={[
      styles.container,
      props.style,
      props.dimOpacity ? commonStyles.dimpOpacity : null,
    ]}
  >
    <ImageBackground
      source={require("../../assets/imgs/header.jpg")}
      style={[
        {
          width: Dimensions.get("window").width,
          height: 30,
          justifyContent: "flex-end",
        },
        props.imageStyle,
      ]}
    />
    {props.showLogo && (
      <Image
        source={require("../../assets/imgs/logo.png")}
        style={[
          {
            width: 120,
            height: 120,
            bottom: 20,
            left: commonStyles.commonHPadding,
          },
          props.logoStyle,
        ]}
      />
    )}
  </View>
);

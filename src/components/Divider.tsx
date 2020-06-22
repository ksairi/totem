import { LinearGradient } from "expo-linear-gradient";
import React from "react";

export default (props) => (
  <LinearGradient
    colors={["transparent", "#57251b", "transparent"]}
    style={[{ width: 5, height: 300, borderRadius: 5 }, props.style]}
  />
);

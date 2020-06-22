import { useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { fontFamily } from "../utils/constants";

import { getImageUrl } from "../utils/functions";
import Error from "./../components/Error";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  welcomeContainer: {
    flex: 0.5,
    paddingLeft: 30,
  },
  img: {
    width: Dimensions.get("window").width - 20,
    height: Dimensions.get("window").height - 230,
    alignSelf: "center",
  },
  imgContainer: {
    flex: 3.5,
    alignSelf: "center",
  },
});

const GET_DESTACADOS = gql`
  {
    destacados {
      id
      descripcion
      grupoProducto {
        descripcion
      }
    }
  }
`;
const onPressImg = (navigation, section) => () => {
  navigation.navigate("HomeScreen", { section });
};

const onPressScreen = (navigation) => () => {
  navigation.navigate("HomeScreen");
};

const getWelcomeComponent = () => (
  <View style={styles.welcomeContainer}>
    <Image
      style={{
        width: 75,
        height: 75,
        bottom: 35,
        right: -10,
        position: "absolute",
      }}
      source={require("../../assets/imgs/logo.png")}
    />
    <Text
      style={{
        fontFamily: fontFamily.goboldBold,
        fontSize: 20,
        paddingBottom: 5,
      }}
    >
      BIENVENIDO
    </Text>
    <Text
      style={{
        fontFamily: fontFamily.goboldBold,
        fontSize: 18,
        marginLeft: 20,
        marginTop: 10,
      }}
    >
      TOCA LA PANTALLA PARA HACER TU PEDIDO
    </Text>
  </View>
);

const showDestacados = (destacados, navigation) => {
  if (destacados && destacados.length > 0) {
    const destacado = destacados[0];
    return (
      <TouchableOpacity
        style={styles.container}
        onPress={onPressScreen(navigation)}
      >
        <Header style={{ flex: 0.7 }} imageStyle={{ height: 80 }} />
        <TouchableOpacity
          key={destacado.id}
          onPress={onPressImg(navigation, destacado.grupoProducto.descripcion)}
          style={styles.imgContainer}
        >
          <View
            style={{
              borderBottomLeftRadius: 25,
              borderBottomRightRadius: 25,
              borderTopRightRadius: 20,
              borderTopLeftRadius: 20,
              overflow: "hidden",
            }}
          >
            <Image
              style={styles.img}
              source={{
                uri: getImageUrl(destacado.id, destacado.descripcion, "png"),
              }}
            />
          </View>
        </TouchableOpacity>
        {getWelcomeComponent()}
        <Footer style={{ flex: 0.1 }} />
      </TouchableOpacity>
    );
  }

  if (!destacados || destacados.length === 0) {
    return getWelcomeComponent();
  }
};
export default ({ navigation }) => {
  const { loading, error, data } = useQuery(GET_DESTACADOS);
  if (error) {
    return <Error />;
  }
  return loading ? (
    <ActivityIndicator size="large" color="#0000ff" />
  ) : (
    showDestacados(data.destacados, navigation)
  );
};

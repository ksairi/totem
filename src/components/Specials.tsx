import { useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React, { useCallback } from "react";
import { ActivityIndicator, Image, StyleSheet, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import Error from "../components/Error";
import { getImageUrl } from "../utils/functions";

const styles = StyleSheet.create({
  container: {
    paddingLeft: 20,
  },
  specialContainer: { paddingBottom: 10 },

  firstContainer: {},
  secondContainer: {
    flexDirection: "row",
  },
  img: {
    height: 100,
    width: 120,
    marginRight: 5,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
  firstImage: {
    height: 200,
    width: 250,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
});

const GET_SPECIALS = gql`
  {
    destacados {
      id
      descripcion
    }
  }
`;

export default (props) => {
  const { loading, error, data } = useQuery(GET_SPECIALS);
  const getFirstSpecial = useCallback(
    (special) => (
      <TouchableOpacity key={special.id} style={[styles.specialContainer]}>
        <Image
          style={[styles.img, styles.firstImage]}
          source={{
            uri: getImageUrl(special.id, special.descripcion, "png"),
          }}
        />
      </TouchableOpacity>
    ),
    []
  );
  const getOtherSpecials = useCallback(
    (specials) =>
      specials.map((special) => (
        <TouchableOpacity key={special.id} style={[styles.specialContainer]}>
          <Image
            style={[styles.img]}
            source={{
              uri: getImageUrl(special.id, special.descripcion, "png"),
            }}
          />
        </TouchableOpacity>
      )),
    []
  );

  if (error) {
    return <Error />;
  }
  return loading ? (
    <ActivityIndicator size="large" color="#0000ff" />
  ) : (
    <View style={[styles.container, props.style]}>
      {data.destacados.length && (
        <View style={styles.firstContainer}>
          {getFirstSpecial(data.destacados[0])}
        </View>
      )}
      {data.destacados.length > 1 && (
        <View style={styles.secondContainer}>
          {getOtherSpecials(data.destacados.slice(1))}
        </View>
      )}
    </View>
  );
};

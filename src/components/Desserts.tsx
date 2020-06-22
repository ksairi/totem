import { useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React from "react";
import { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Error from "../components/Error";
import { colors, commonStyles, fontFamily } from "../utils/constants";
import { getImageUrl } from "../utils/functions";

const styles = StyleSheet.create({
  container: {
    height: "20%",
    justifyContent: "flex-start",
    padding: commonStyles.commonHPadding,
    paddingTop: 5,
    paddingBottom: 5,
  },
  listContainer: {
    padding: commonStyles.commonHPadding,
    justifyContent: "flex-start",
    paddingTop: 5,
    paddingBottom: 5,
  },
  title: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
  },
  dessertImage: {
    height: 40,
    width: 40,
    resizeMode: "contain",
  },
  selected: {
    backgroundColor: colors.selected,
    height: 2,
    width: 25,
    alignSelf: "center",
  },
  price: {
    color: "#5d1215",
    fontSize: 9,
    fontFamily: fontFamily.goboldBold,
    marginTop: 2,
    textAlign: "center",
  },
});

const GET_DESSERTS = gql`
  {
    postres {
      id
      descripcion
      precio
    }
  }
`;

export default (props) => {
  const { loading, error, data } = useQuery(GET_DESSERTS);

  const onSelect = useCallback(
    (item) => {
      props.setSelectedDessert((selectedDessert) => {
        return selectedDessert && selectedDessert.id === item.id
          ? null
          : { id: item.id, description: item.descripcion, price: item.precio };
      });
    },
    [props.selectedDessert]
  );
  // tslint:disable-next-line: no-shadowed-variable
  const Item = useCallback(
    (item) => (
      <TouchableOpacity onPress={() => onSelect(item)}>
        <Image
          style={styles.dessertImage}
          source={{
            uri: getImageUrl(item.id, item.descripcion, "png"),
          }}
        />
        <Text style={styles.price}>${item.precio}</Text>
        {props.selectedDessert && props.selectedDessert.id === item.id && (
          <View style={[styles.selected]} />
        )}
      </TouchableOpacity>
    ),
    [props.selectedDessert]
  );

  const renderItem = useCallback(
    () => ({ item }) => (
      <Item id={item.id} descripcion={item.descripcion} precio={item.precio} />
    ),
    [props.selectedDessert]
  );
  if (loading) {
    return <ActivityIndicator />;
  }
  if (error) {
    return <Error />;
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TE GUSTARÍA SUMAR ALGUN POSTRE?</Text>
      <SafeAreaView style={styles.listContainer}>
        <FlatList
          horizontal={true}
          data={data.postres}
          renderItem={renderItem()}
          extraData={props.selectedDessert}
          keyExtractor={(item) => item.id}
        />
      </SafeAreaView>
    </View>
  );
};

import { useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React, { useEffect } from "react";
import { useCallback } from "react";
import {
  ActivityIndicator,
  Image,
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
    justifyContent: "flex-start",
    padding: commonStyles.commonHPadding,
    paddingTop: 5,
    paddingBottom: 0,
  },
  drinksTypesSelection: { width: "23%" },
  drinksContainer: {
    flexDirection: "row",
    width: "43%",
    flexWrap: "wrap",
  },
  sizesContainer: {
    flexDirection: "row",
    width: "33%",
    flexWrap: "wrap",
  },
  title: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
    paddingBottom: 10,
  },
  drinkImage: {
    resizeMode: "contain",
    height: 25,
    width: 25,
  },
  typeName: {
    fontFamily: fontFamily.fontanaSemibold,
    fontSize: 10,
  },
  selectedType: {
    backgroundColor: colors.backgroundSelected,
    borderBottomWidth: 2,
    borderColor: colors.selected,
    borderRadius: 3,
    padding: 3,
  },
  drinkTypeItemContainer: {
    paddingVertical: 5,
  },

  drinkItemContainer: {
    paddingLeft: 5,
    paddingBottom: 5,
  },

  sizeItemContainer: {
    paddingLeft: 5,
    paddingBottom: 5,
  },
  sizePrice: {
    color: colors.selected,
    fontFamily: fontFamily.goboldBold,
    fontSize: 6,
    top: -7,
  },
  sizeName: {
    color: "grey",
    fontFamily: fontFamily.fontanaLight,
    fontSize: 6,
  },

  sizeImage: {
    height: 20,
    width: 20,
    resizeMode: "contain",
  },

  description: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
  },
  selectedDrink: {
    borderColor: colors.backgroundSelected,
    borderWidth: 2,
  },
  selectedSize: {
    borderColor: colors.selected,
    borderTopWidth: 2,
    width: 20,
    alignSelf: "center",
  },
  footerTitle: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 9,
    textAlign: "center",
    borderBottomWidth: 2,
    borderColor: colors.selected,
  },
});

const GET_DRINKS = gql`
  {
    tipoBebidas {
      id
      descripcion
      bebidas {
        id
        descripcion
      }
    }
  }
`;
const GET_SIZES = gql`
  {
    tamanios {
      id
      descripcion
    }
  }
`;
const GET_DRINK_SIZES = gql`
  {
    bebidasTamanios {
      bebidaId
      tamanioId
      precio
    }
  }
`;
export default (props) => {
  const { loading, error, data } = useQuery(GET_DRINKS);
  const { data: sizesData } = useQuery(GET_SIZES);
  const { data: drinksSizeData } = useQuery(GET_DRINK_SIZES);

  const onDrinkSelect = useCallback(
    (type, drink, size) => () => {
      if (type) {
        // tslint:disable-next-line: no-shadowed-variable
        props.setSelectedDrink((selectedDrink) => ({
          ...selectedDrink,
          type,
          drink: { id: null, tamanios: [] },
        }));
      }
      if (drink) {
        // tslint:disable-next-line: no-shadowed-variable
        props.setSelectedDrink((selectedDrink) => ({
          ...selectedDrink,
          drink:
            selectedDrink.drink.id !== drink.id
              ? {
                  id: drink.id,
                  description: drink.descripcion,
                  price: drink.precio,
                }
              : { id: null },
          size: { id: null },
        }));
      }
      if (size) {
        // tslint:disable-next-line: no-shadowed-variable
        props.setSelectedDrink((selectedDrink) => ({
          ...selectedDrink,
          size,
        }));
      }
    },
    []
  );
  const getDrinksBySelectedType = useCallback(
    () => (props.selectedDrink.type.id ? props.selectedDrink.type.bebidas : []),
    [props.selectedDrink.type]
  );
  const getSizesBySelectedDrink = useCallback(() => {
    const result = [];
    if (drinksSizeData.bebidasTamanios) {
      drinksSizeData.bebidasTamanios
        .filter(
          (bebidaTamanio) =>
            bebidaTamanio.bebidaId.toString() ===
            props.selectedDrink.drink.id.toString()
        )
        .forEach((bebidaTamanio) => {
          const drinkSize = sizesData.tamanios.find(
            (tamanio) =>
              tamanio.id.toString() === bebidaTamanio.tamanioId.toString()
          );
          if (drinkSize) {
            result.push({
              id: drinkSize.id,
              description: drinkSize.descripcion,
              price: bebidaTamanio.precio,
            });
          }
        });
    }
    return result;
  }, [props.selectedDrink.drink]);
  useEffect(() => {
    if (data && data.tipoBebidas && data.tipoBebidas.length) {
      if (!props.selectedDrink.type.id) {
        // tslint:disable-next-line: no-shadowed-variable
        props.setSelectedDrink((selectedDrink) => ({
          ...selectedDrink,
          type: data.tipoBebidas[0],
        }));
      }
      if (
        props.selectedDrink.drink.id &&
        props.selectedDrink.size &&
        !props.selectedDrink.size.id
      ) {
        // tslint:disable-next-line: no-shadowed-variable
        props.setSelectedDrink((selectedDrink) => ({
          ...selectedDrink,
          size: getSizesBySelectedDrink()[0],
        }));
      }
    }
  });

  if (loading) {
    return <ActivityIndicator />;
  }
  if (error) {
    return <Error />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CON QUÉ BEBIDA VAS A ACOMPAÑARLO?</Text>
      <View style={{ flexDirection: "row" }}>
        <View style={styles.drinksTypesSelection}>
          {data && data.tipoBebidas ? (
            data.tipoBebidas.map((tipoBebida) => (
              <TouchableOpacity
                key={tipoBebida.id}
                onPress={onDrinkSelect(tipoBebida, null, null)}
                style={[styles.drinkTypeItemContainer]}
              >
                <Text
                  style={[
                    styles.typeName,
                    props.selectedDrink.type.id === tipoBebida.id
                      ? [
                          styles.selectedType,
                          {
                            width: tipoBebida.descripcion.length * 9,
                            textAlign: "center",
                          },
                        ]
                      : null,
                  ]}
                >
                  {tipoBebida.descripcion}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <ActivityIndicator />
          )}
        </View>
        {props.selectedDrink.type.id ? (
          <View style={styles.drinksContainer}>
            {getDrinksBySelectedType().map((drink) => {
              return (
                <View key={drink.id}>
                  <TouchableOpacity
                    onPress={onDrinkSelect(null, drink, null)}
                    style={[styles.drinkItemContainer]}
                  >
                    <Image
                      style={[
                        styles.drinkImage,
                        props.selectedDrink.drink.id === drink.id
                          ? styles.selectedDrink
                          : null,
                      ]}
                      source={{
                        uri: getImageUrl(drink.id, drink.descripcion, "png"),
                      }}
                    />
                  </TouchableOpacity>
                </View>
              );
            })}
            <Text style={styles.footerTitle}>Seleccioná tu opción</Text>
          </View>
        ) : null}
        {props.selectedDrink.drink.id ? (
          <View style={styles.sizesContainer}>
            {getSizesBySelectedDrink().map((size) => {
              return (
                <View key={size.id}>
                  <TouchableOpacity
                    key={size.id}
                    onPress={onDrinkSelect(null, null, size)}
                    style={[styles.sizeItemContainer]}
                  >
                    <Image
                      style={styles.sizeImage}
                      source={{
                        uri: getImageUrl(size.id, size.description, "png"),
                      }}
                    />
                    <Text style={styles.sizePrice}>${size.price}</Text>
                    <Text style={styles.sizeName}>{size.description}</Text>
                    <View>
                      {props.selectedDrink.size.id === size.id && (
                        <View style={styles.selectedSize} />
                      )}
                    </View>
                  </TouchableOpacity>
                </View>
              );
            })}
            <Text style={styles.footerTitle}>Seleccioná tu tamaño</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

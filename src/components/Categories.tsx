import { useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React, { useCallback } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import Error from "../components/Error";
import { colors, commonStyles, fontFamily } from "../utils/constants";

import { GrupoProducto } from "utils/schema";

type Props = {
  onCategorySelected: (item: GrupoProducto) => void;
  dimOpacity: boolean;
  categorySelected: GrupoProducto;
  style?: ViewStyle;
};

type CategoriesData = {
  gruposProductos: GrupoProducto[];
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  categoryContainer: { marginVertical: 12 },
  categoryText: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 13,
    textAlign: "center",
  },
});

const GET_CATEGORIES = gql`
  {
    gruposProductos {
      id
      descripcion
      productos {
        id
        descripcion
        precio
        esNuevo
        orden
        tiposCocciones {
          id
          descripcion
        }
        tiposPanes {
          id
          descripcion
          precio
        }
        aderezos {
          id
          descripcion
          precio
        }
        agregados {
          id
          descripcion
          precio
        }
      }
    }
  }
`;

export default (props: Props) => {
  const { loading, error, data } = useQuery<CategoriesData>(GET_CATEGORIES);

  const categoryOnPress = useCallback(
    (grupoProducto) => () => {
      props.onCategorySelected(grupoProducto);
    },
    []
  );
  if (error) {
    return <Error />;
  }
  return loading ? (
    <ActivityIndicator size="large" color="#0000ff" />
  ) : (
    <View
      style={[
        styles.container,
        props.style,
        props.dimOpacity ? commonStyles.dimpOpacity : null,
      ]}
    >
      {data.gruposProductos.map((grupoProducto) => (
        <TouchableOpacity
          key={grupoProducto.id}
          onPress={categoryOnPress(grupoProducto)}
          style={[styles.categoryContainer]}
        >
          <Text style={[styles.categoryText]}>{grupoProducto.descripcion}</Text>
          {props.categorySelected?.id === grupoProducto.id && (
            <View
              style={{
                backgroundColor: colors.selected,
                height: 2,
                width: 60,
                alignSelf: "center",
              }}
            />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

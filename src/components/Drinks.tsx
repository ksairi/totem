import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React from 'react'
import { useCallback, useState } from 'react'
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import Error from '../components/Error'
import { colors, fontFamily } from '../utils/constants'
import { getImageUrl } from '../utils/functions'

const GET_DRINKS = gql`
  {
    bebidas {
      id
      descripcion
      precio
      tamanios {
        id
        descripcion
        precio
      }
    }
  }
`
export default () => {
  const { loading, error, data } = useQuery(GET_DRINKS)
  const [selectedFries, setSelectedFries] = useState({
    fries: { id: null },
    addon: { id: null },
  })
  const onFriesSelect = useCallback(
    (friesItem, addonItem) => () => {
      if (addonItem) {
        setSelectedFries({ ...selectedFries, addon: addonItem })
      }
      setSelectedFries({ ...selectedFries, fries: friesItem })
    },
    [],
  )
  const friesAddons =
    data && data.bebidas
      ? new Set<string>(
          [].concat.apply(
            [],
            data.papasFritas.map(fries =>
              fries.agregados.map(({ id, descripcion, precio }) =>
                JSON.stringify({ id, descripcion, precio }),
              ),
            ),
          ),
        )
      : new Set<string>()

  if (loading) {
    return <ActivityIndicator />
  }
  if (error) {
    return <Error />
  }
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>QUERÉS SUMAR PAPAS A TU PEDIDO?</Text>
      </View>
      <View style={styles.itemsImagesContainer}>
        {data && data.bebidas ? (
          data.bebidas.map(item => (
            <TouchableOpacity
              key={item.id}
              onPress={onFriesSelect(item, null)}
              style={[styles.itemContainer]}>
              <Image
                style={styles.friesImage}
                source={{
                  uri: getImageUrl(item.id, item.descripcion, 'png'),
                }}
              />
              <Text
                style={[
                  styles.friesName,
                  selectedFries.fries.id === item.id
                    ? styles.selectedFries
                    : null,
                ]}>
                {item.descripcion}
              </Text>
            </TouchableOpacity>
          ))
        ) : (
          <ActivityIndicator />
        )}
      </View>
      <View style={styles.itemsImagesContainer}>
        {friesAddons.size > 0 ? (
          Array.from(friesAddons).map(str => {
            const addonItem = JSON.parse(str)
            return (
              <TouchableOpacity
                key={addonItem.id}
                onPress={onFriesSelect(null, addonItem)}
                style={[styles.itemContainer]}>
                <Text style={styles.addon}>{addonItem.description}</Text>
                <View>
                  {selectedFries.addon.id === addonItem.id && (
                    <View
                      style={[styles.selected, styles.selectedAddOnFries]}
                    />
                  )}
                  <Text style={styles.price}>+${addonItem.precio}</Text>
                </View>
              </TouchableOpacity>
            )
          })
        ) : (
          <ActivityIndicator />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingLeft: 15,
  },
  itemsImagesContainer: {},
  titleContainer: {
    flexDirection: 'row',
  },
  title: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
    alignSelf: 'center',
  },
  friesImage: {
    height: 40,
    width: 40,
  },
  friesName: {},
  itemContainer: {
    paddingTop: 10,
    paddingLeft: 10,
    alignItems: 'center',
  },

  productImage: {},

  description: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
    textAlign: 'center',
  },
  selectedFries: {
    width: 40,
    backgroundColor: 'yellow',
    borderWidth: 2,
    borderColor: colors.selected,
  },
  addon: {},
  selected: {
    backgroundColor: colors.selected,
    height: 2,
  },
  selectedAddOnFries: {
    width: 30,
  },
  price: {
    color: '#5d1215',
    fontSize: 12,
    fontFamily: fontFamily.goboldBold,
    textAlign: 'right',
  },
})

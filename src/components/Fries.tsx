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
import { colors, commonStyles, fontFamily } from '../utils/constants'
import { getImageUrl } from '../utils/functions'

const GET_FRIES = gql`
  {
    papasFritas {
      id
      descripcion
      precio
      agregados {
        id
        descripcion
        precio
      }
    }
  }
`
export default () => {
  const { loading, error, data } = useQuery(GET_FRIES)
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
  const getDescription = useCallback(descripcion => {
    const result = descripcion.split(' ')
    return result.length === 2 ? result[1] : result[0]
  }, [])
  const getNamePadding = useCallback(
    index => ({
      paddingLeft: index === 0 ? 20 : index * 25,
    }),
    [],
  )
  const getImagePadding = useCallback(
    index => ({
      paddingLeft: index === 0 ? 0 : index * 45,
    }),
    [],
  )
  const friesAddons =
    data && data.papasFritas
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
      <Text style={styles.title}>QUERÉS SUMAR PAPAS A TU PEDIDO?</Text>
      <View style={styles.friesSelection}>
        <View style={styles.friesContainer}>
          {data && data.papasFritas ? (
            data.papasFritas.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                onPress={onFriesSelect(item, null)}
                style={[styles.itemContainer]}>
                <Image
                  style={[getImagePadding(index), styles.friesImage]}
                  source={{
                    uri: getImageUrl(item.id, item.descripcion, 'png'),
                  }}
                />
                <Text
                  style={[
                    getNamePadding(index),
                    styles.friesName,
                    selectedFries.fries.id === item.id
                      ? styles.selectedFries
                      : null,
                  ]}>
                  {getDescription(item.descripcion)}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <ActivityIndicator />
          )}
        </View>
        <View style={styles.addonsContainer}>
          {friesAddons.size > 0 ? (
            Array.from(friesAddons).map(str => {
              const addonItem = JSON.parse(str)
              return (
                <TouchableOpacity
                  key={addonItem.id}
                  onPress={onFriesSelect(null, addonItem)}
                  style={[styles.itemContainer]}>
                  <Text style={styles.addon}>{addonItem.descripcion}</Text>
                  <View>
                    {selectedFries.addon.id === addonItem.id && (
                      <View
                        style={[styles.selected, styles.selectedAddOnFries]}
                      />
                    )}
                    <Text style={styles.price}>
                      +${addonItem.precio ? addonItem.precio : 0}
                    </Text>
                  </View>
                </TouchableOpacity>
              )
            })
          ) : (
            <ActivityIndicator />
          )}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    padding: commonStyles.commonHPadding,
  },
  friesSelection: {
    flexDirection: 'row',
  },
  friesContainer: {
    justifyContent: 'flex-start',
    flex: 1,
  },
  addonsContainer: {
    flex: 2,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  title: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 12,
  },
  friesImage: {
    height: 40,
    width: 40,
  },
  friesName: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 10,
  },
  itemContainer: {
    paddingTop: 10,
    paddingLeft: 10,
  },

  productImage: {},

  description: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
  },
  selectedFries: {
    width: 40,
    backgroundColor: 'yellow',
    borderWidth: 2,
    borderColor: colors.selected,
  },
  addon: { fontFamily: fontFamily.goboldBold, fontSize: 12 },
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

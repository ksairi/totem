import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React from 'react'
import { useCallback } from 'react'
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
export default props => {
  const { loading, error, data } = useQuery(GET_FRIES)
  const onFriesSelect = useCallback(
    (friesItem, addonItem) => () => {
      if (addonItem) {
        // tslint:disable-next-line: no-shadowed-variable
        props.setSelectedFries(selectedFries => ({
          ...selectedFries,
          addon:
            addonItem.id === selectedFries.addon.id || !selectedFries.fries.id
              ? { id: null }
              : {
                  id: addonItem.id,
                  description: addonItem.descripcion,
                  price: addonItem.precio,
                },
        }))
      } else {
        // tslint:disable-next-line: no-shadowed-variable
        props.setSelectedFries(selectedFries => ({
          ...selectedFries,
          fries:
            selectedFries.fries.id === friesItem.id
              ? { id: null }
              : {
                  id: friesItem.id,
                  description: friesItem.descripcion,
                  price: friesItem.precio,
                },
          addon:
            selectedFries.fries.id === friesItem.id
              ? { id: null }
              : selectedFries.addon,
        }))
      }
    },
    [],
  )
  const getDescription = useCallback(descripcion => {
    const result = descripcion.split(' ')
    return result.length === 2 ? result[1] : result[0]
  }, [])
  // const getNamePadding = useCallback(
  //   index => ({
  //     paddingLeft: index === 0 ? 20 : index * 25,
  //   }),
  //   [],
  // )
  const getImagePadding = useCallback(
    index => ({
      paddingLeft: index === 0 ? 0 : index * 20,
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
                style={[styles.itemContainer, getImagePadding(index)]}>
                <Image
                  style={[styles.friesImage]}
                  source={{
                    uri: getImageUrl(item.id, item.descripcion, 'png'),
                  }}
                />
                {/* <View style={getNamePadding(index)}> */}
                <View>
                  <Text
                    style={[
                      styles.friesName,
                      props.selectedFries.fries.id === item.id
                        ? {
                            ...styles.selectedFries,
                            width: item.descripcion.length * 3.7,
                          }
                        : null,
                    ]}>
                    {getDescription(item.descripcion)}
                  </Text>
                </View>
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
                  style={[styles.addOnContainer]}>
                  <Text style={styles.addon}>{addonItem.descripcion}</Text>
                  <View>
                    {props.selectedFries.addon.id === addonItem.id && (
                      <View
                        style={[
                          styles.selected,
                          { width: addonItem.descripcion.length * 6 },
                        ]}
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
    paddingTop: 5,
    height: '37%',
  },
  friesSelection: {
    flexDirection: 'row',
  },
  friesContainer: {
    paddingLeft: 5,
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
    fontSize: 10,
  },
  friesImage: {
    resizeMode: 'contain',
    height: 30,
    width: 50,
  },
  friesName: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 10,
    textAlign: 'center',
  },
  itemContainer: {
    paddingTop: 5,
    width: 90,
  },

  addOnContainer: { paddingTop: 5, paddingLeft: 10 },

  description: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
  },
  selectedFries: {
    backgroundColor: colors.backgroundSelected,
    borderBottomWidth: 1,
    borderColor: colors.selected,
    borderRadius: 10,
    padding: 1,
  },
  addon: { fontFamily: fontFamily.goboldBold, fontSize: 12 },
  selected: {
    backgroundColor: colors.selected,
    height: 2,
  },
  price: {
    color: '#5d1215',
    fontSize: 12,
    fontFamily: fontFamily.goboldBold,
    textAlign: 'right',
  },
})

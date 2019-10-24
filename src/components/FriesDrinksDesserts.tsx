import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React, { useCallback, useState } from 'react'
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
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

const GET_DESSERTS = gql`
  {
    desserts {
      id
      descripcion
      precio
    }
  }
`

export default props => {
  const {
    // loading: friesLoading,
    // error: friesError,
    data: friesData,
  } = useQuery(GET_FRIES)
  const {
    //loading: drinksLoading,
    // error: drinksError,
    data: drinksData,
  } = useQuery(GET_DRINKS)
  const {
    // loading: dessertsLoading,
    //  error: dessertsError,
    //  data: dessertsData,
  } = useQuery(GET_DESSERTS)

  const [selectedFries, setSelectedFries] = useState({
    fries: { id: null },
    addon: { id: null },
  })
  // const [selecteDrink, setSelecteDrink] = useState({ drink: {}, size: {} })
  // const [selectedDessert, setSelectedDessert] = useState({})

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
    friesData && friesData.papasFritas
      ? new Set<string>(
          [].concat.apply(
            [],
            friesData.papasFritas.map(fries =>
              fries.agregados.map(({ id, descripcion, precio }) =>
                JSON.stringify({ id, descripcion, precio }),
              ),
            ),
          ),
        )
      : new Set<string>()

  return (
    <Modal animationType='slide' transparent={true} visible={props.visible}>
      <View style={[commonStyles.modal]}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>QUERÉS SUMAR PAPAS A TU PEDIDO?</Text>
        </View>
        <View style={styles.itemsImagesContainer}>
          {friesData && friesData.papasFritas ? (
            friesData.map(item => (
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
        <Image
          style={[styles.productImage, props.productImageStyle]}
          source={props.image}
        />
      </View>

      <View style={[styles.container]}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>QUERÉS SUMAR PAPAS A TU PEDIDO?</Text>
        </View>
        <View style={styles.drinksCategoryContainer}>
          {drinksData && drinksData.bebidas ? (
            drinksData.bebidas.map(item => (
              <TouchableOpacity
                key={item.id}
                //onPress={onDrinksCategorySelect(item)}
                style={[styles.itemContainer]}>
                <Text style={styles.friesName}>{item.descripcion}</Text>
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
                  style={[
                    styles.itemContainer,
                    selectedFries.addon.id === addonItem.id
                      ? styles.selectedAddon
                      : null,
                  ]}>
                  <Text style={styles.addon}>{addonItem.description}</Text>
                  <Text style={styles.price}>+${addonItem.precio}</Text>
                </TouchableOpacity>
              )
            })
          ) : (
            <ActivityIndicator />
          )}
        </View>
        <Image
          style={[styles.productImage, props.productImageStyle]}
          source={props.image}
        />
      </View>

      <View style={[commonStyles.modal]}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>QUERÉS SUMAR PAPAS A TU PEDIDO?</Text>
        </View>
        <View style={styles.itemsImagesContainer}>
          {friesData.papasFritas ? (
            friesData.map(item => (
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
                <Text style={styles.friesName}>{item.descripcion}</Text>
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
                  style={[
                    styles.itemContainer,
                    selectedFries.addon.id === addonItem.id
                      ? styles.selectedAddon
                      : null,
                  ]}>
                  <Text style={styles.addon}>{addonItem.description}</Text>
                  <Text style={styles.price}>+${addonItem.precio}</Text>
                </TouchableOpacity>
              )
            })
          ) : (
            <ActivityIndicator />
          )}
        </View>
        <Image
          style={[styles.productImage, props.productImageStyle]}
          source={props.image}
        />
      </View>

      <View style={[styles.container]}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>CON QUÉ BEBIDA QUERES ACOMPAÑARLO?</Text>
        </View>
        <View style={styles.itemsImagesContainer}>
          {friesData.papasFritas ? (
            friesData.map(item => (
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
                <Text style={styles.friesName}>{item.descripcion}</Text>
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
                  style={[
                    styles.itemContainer,
                    selectedFries.addon.id === addonItem.id
                      ? styles.selectedAddon
                      : null,
                  ]}>
                  <Text style={styles.addon}>{addonItem.description}</Text>
                  <Text style={styles.price}>+${addonItem.precio}</Text>
                </TouchableOpacity>
              )
            })
          ) : (
            <ActivityIndicator />
          )}
        </View>
        <Image
          style={[styles.productImage, props.productImageStyle]}
          source={props.image}
        />
      </View>
    </Modal>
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
  drinksCategoryContainer: {},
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
  selectedAddon: {},
  itemsContainer: {
    flexDirection: 'row',
    width: Dimensions.get('window').width * 0.57,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  itemContainer: {
    paddingTop: 10,
    paddingLeft: 10,
    alignItems: 'center',
  },

  priceText: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 11,
  },
  productImage: {},
  descriptionText: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 13,
    textAlign: 'center',
    paddingTop: 10,
    width: 100,
    flexWrap: 'wrap',
  },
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

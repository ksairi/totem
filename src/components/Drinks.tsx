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

const GET_DRINKS = gql`
  {
    tipoBebidas {
      id
      descripcion
      bebidas {
        id
        descripcion
        tamanios {
          tamanioId
          precio
        }
      }
    }
  }
`
// const GET_SIZES = gql`
//   {
//     tamanios {
//       id
//       descripcion
//     }
//   }
// `
export default () => {
  const { loading, error, data } = useQuery(GET_DRINKS)
  // const {
  //   loading: loadingSizes,
  //   error: sizesError,
  //   data: sizesData,
  // } = useQuery(GET_SIZES)
  const [selectedDrink, setSelectedDrink] = useState({
    type: { id: null, bebidas: [] },
    drink: { id: null, tamanios: [] },
    size: { id: null },
  })
  const onDrinkSelect = useCallback(
    (type, drink, size) => () => {
      if (type) {
        // tslint:disable-next-line: no-shadowed-variable
        setSelectedDrink(selectedDrink => ({
          ...selectedDrink,
          type,
        }))
      }
      if (drink) {
        // tslint:disable-next-line: no-shadowed-variable
        setSelectedDrink(selectedDrink => ({
          ...selectedDrink,
          drink,
        }))
      }
      if (size) {
        // tslint:disable-next-line: no-shadowed-variable
        setSelectedDrink(selectedDrink => ({
          ...selectedDrink,
          size,
        }))
      }
    },
    [],
  )
  const getDrinksBySelectedType = useCallback(
    () => (selectedDrink.type.id ? selectedDrink.type.bebidas : []),
    [],
  )
  const getSizesBySelectedDrink = useCallback(
    () => (selectedDrink.drink.id ? selectedDrink.drink.tamanios : []),
    [],
  )

  if (loading) {
    return <ActivityIndicator />
  }
  if (error) {
    return <Error />
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CON QUÉ BEBIDA VAS A ACOMPAÑARLO?</Text>
      <View style={styles.drinksSelection}>
        {data && data.tipoBebidas ? (
          data.tipoBebidas.map(tipoBebida => (
            <TouchableOpacity
              key={tipoBebida.id}
              onPress={onDrinkSelect(tipoBebida, null, null)}
              style={[styles.itemContainer]}>
              <Text
                style={[
                  styles.typeName,
                  selectedDrink.type.id === tipoBebida.id
                    ? styles.selectedType
                    : null,
                ]}>
                {tipoBebida.descripcion}
              </Text>
            </TouchableOpacity>
          ))
        ) : (
          <ActivityIndicator />
        )}
      </View>
      <View style={styles.drinksContainer}>
        {getDrinksBySelectedType().map(drink => {
          return (
            <>
              <TouchableOpacity
                key={drink.id}
                onPress={onDrinkSelect(null, drink, null)}
                style={[
                  styles.itemContainer,
                  selectedDrink.drink.id === drink.id
                    ? styles.selectedDrink
                    : null,
                ]}>
                <Image
                  style={styles.drinkImage}
                  source={{
                    uri: getImageUrl(drink.id, drink.descripcion, 'png'),
                  }}
                />
              </TouchableOpacity>
              <Text>Seleccioná tu opción</Text>
            </>
          )
        })}
      </View>
      <View style={styles.sizesContainer}>
        {getSizesBySelectedDrink().map(size => {
          return (
            <>
              <TouchableOpacity
                key={size.id}
                onPress={onDrinkSelect(null, null, size)}
                style={[styles.itemContainer]}>
                <Image
                  style={styles.drinkImage}
                  source={{
                    uri: getImageUrl(size.id, size.descripcion, 'png'),
                  }}
                />
                <View>
                  {selectedDrink.size.id === size.id && (
                    <View style={styles.selectedSize} />
                  )}
                </View>
              </TouchableOpacity>
              <Text>Seleccioná tu tamaño</Text>
            </>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    padding: commonStyles.commonHPadding,
  },
  drinksSelection: {
    flexDirection: 'row',
  },
  drinksContainer: {
    flexDirection: 'row',
  },
  sizesContainer: {
    flexDirection: 'row',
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
  drinkImage: {
    resizeMode: 'contain',
    height: 60,
    width: 60,
  },
  typeName: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 10,
    top: -5,
    textAlign: 'center',
  },
  selectedType: {
    backgroundColor: 'yellow',
    borderBottomWidth: 2,
    borderColor: colors.selected,
    borderRadius: 10,
    padding: 3,
  },
  itemContainer: {
    paddingTop: 10,
    paddingLeft: 10,
  },

  description: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 10,
  },
  selectedDrink: {
    borderColor: colors.selected,
    borderWidth: 2,
  },
  selectedSize: {
    borderColor: colors.selected,
    borderTopWidth: 2,
    width: 10,
  },
})

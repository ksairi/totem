import React, { useCallback, useState } from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { fontFamily } from '../utils/constants'

export default props => {
  const [selected, setSelected] = useState({ id: null })
  const addProductDetailCallback = useCallback(
    item => () => {
      props.onProductSelected(props.key, item.descripcion, item.precio)
      setSelected(item)
    },
    [],
  )
  return (
    <View style={[styles.container]}>
      <View style={styles.titleContainer}>
        <Text>{props.title}</Text>
        {props.free && <Text>SIN COSTO</Text>}
      </View>
      <View style={styles.itemsContainer}>
        {props.items.map(item => (
          <TouchableOpacity
            key={item.id}
            onPress={addProductDetailCallback(item)}
            style={[styles.itemContainer]}>
            <View>
              <Text style={[styles.description]}>{item.descripcion}</Text>
              {selected.id === item.id && (
                <View
                  style={{
                    backgroundColor: '#5d1215',
                    height: 2,
                    width: 60,
                    alignSelf: 'center',
                  }}
                />
              )}
              {item.precio && <Text style={styles.price}>+${item.precio}</Text>}
            </View>
          </TouchableOpacity>
        ))}
        <Image style={styles.productImage} source={props.image} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  titleContainer: {
    flexDirection: 'row',
  },

  itemsContainer: {
    flexDirection: 'row',
  },
  itemContainer: {
    paddingVertical: 20,
    alignItems: 'center',
    paddingLeft: 10,
  },

  priceText: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 11,
  },
  productImage: {
    height: 75,
    width: 109,
  },
  descriptionText: {
    fontFamily: fontFamily.fontanaLight,
    fontSize: 13,
    textAlign: 'center',
    paddingTop: 10,
    width: 100,
    flexWrap: 'wrap',
  },
  selected: {},
  description: {},
  price: {},
})

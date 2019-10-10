import { useMutation } from '@apollo/react-hooks'
import gql from 'graphql-tag'
import React, { useCallback } from 'react'
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { fontFamily } from '../utils/constants'
import { getImageUrl } from '../utils/functions'

const ADD_CART_ITEM = gql`
  mutation AddCartItem(
    $productId: Int!
    $description: Int!
    $qty: Int
    $price: Int
  ) {
    addCartItem(
      productId: $productId
      description: $description
      qty: $qty
      price: $price
    ) @client
  }
`

export default props => {
  if (!props.products) {
    return null
  }
  const [addCartItem] = useMutation(ADD_CART_ITEM)
  const addCartItemCallback = useCallback(
    (productId, description, price) => () => {
      addCartItem({ variables: { productId, description, qty: 1, price } })
    },
    [],
  )
  return (
    <ScrollView style={[props.style]}>
      <View style={[styles.container]}>
        {props.products.map(product => (
          <TouchableOpacity
            key={product.id}
            onPress={addCartItemCallback(
              product.id,
              product.descripcion,
              product.precio,
            )}
            style={[styles.productContainer]}>
            <View style={{ flexDirection: 'row', flex: 1, paddingBottom: 25 }}>
              <View style={{ flex: 1.4, bottom: -40 }}>
                {product.esNuevo && (
                  <Image
                    style={{ height: 45, width: 45 }}
                    source={require('../../assets/imgs/newProduct.png')}
                  />
                )}
              </View>
              <ImageBackground
                style={styles.priceBackground}
                source={require('../../assets/imgs/priceBg.png')}>
                <Text style={styles.priceText}> ${product.precio}</Text>
              </ImageBackground>
            </View>
            <Image
              style={styles.productImage}
              source={{
                uri: getImageUrl(product.id, product.descripcion, 'png'),
              }}
            />
            <Text style={styles.descriptionText}> {product.descripcion}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  productContainer: {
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
  priceBackground: {
    height: 32,
    width: 47,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
})

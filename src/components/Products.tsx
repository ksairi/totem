import React from 'react'
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { fontFamily } from '../utils/constants'
import { getImageUrl } from '../utils/functions'

export default props => {
  if (!props.products) {
    return null
  }
  return (
    <View style={[styles.container, props.style]}>
      {props.products.map(product => (
        <TouchableOpacity
          key={product.id}
          //onPress={callback}
          style={[styles.productContainer]}>
          <View style={{ flexDirection: 'row', flex: 1, paddingBottom: 35 }}>
            <View style={{ flex: 1.4 }}>
              {product.esNuevo && (
                <Image
                  style={{ height: 50, width: 50 }}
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
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  productContainer: {
    paddingVertical: 20,
    alignItems: 'center',
    paddingHorizontal: 5,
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
    fontSize: 15,
    textAlign: 'center',
    paddingTop: 10,
  },
  priceBackground: {
    height: 32,
    width: 47,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
})

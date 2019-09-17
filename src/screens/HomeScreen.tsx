import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React, { useCallback, useState } from 'react'
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native'
import Categories from '../components/Categories'
import Divider from '../components/Divider'
import Header from '../components/Header'
import Products from '../components/Products'
import Promotions from '../components/Promotions'
import Specials from '../components/Specials'
import { commonStyles, fontFamily } from '../utils/constants'

const GET_PROMOTIONS = gql`
  {
    promociones {
      id
      descripcion
    }
  }
`

export default () => {
  const { loading, data } = useQuery(GET_PROMOTIONS)
  const [categorySelected, setCategorySelected] = useState(null)

  const categoryOnPress = useCallback(
    grupoProducto => {
      setCategorySelected(grupoProducto)
    },
    [categorySelected],
  )
  return (
    <>
      <Header
        style={{ flex: 1.3 }}
        imageStyle={{ height: 80 }}
        logoStyle={{ top: -50 }}
        showLogo
      />
      <View
        style={[
          { paddingHorizontal: commonStyles.commonHPadding },
          styles.container,
        ]}>
        <View style={{ paddingRight: 10, flex: 0.3 }}>
          <Categories style={{}} onCategorySelected={categoryOnPress} />
        </View>
        <Divider style={{ flex: 0.02, height: 250 }} />
        {categorySelected ? (
          <Products
            style={{ flex: 1, top: -120, paddingHorizontal: 10 }}
            products={categorySelected.productos}
          />
        ) : (
          <View style={{ flex: 1, top: -70 }}>
            <Specials style={{}} />
          </View>
        )}
      </View>
      {!categorySelected && !loading && data && (
        <View>
          <Text
            style={{
              fontFamily: fontFamily.goboldBold,
              fontSize: 19,
              paddingHorizontal: commonStyles.commonHPadding,
            }}>
            PROMOCIONES
          </Text>
          <Image
            style={{ width: Dimensions.get('window').width, height: 25 }}
            source={require('../../assets/imgs/footer.png')}
          />
          <Promotions data={data.promociones} />
          <Image
            style={{ width: Dimensions.get('window').width, height: 5 }}
            source={require('../../assets/imgs/header.jpg')}
          />
        </View>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 2,
    width: Dimensions.get('window').width,
  },
  categoryContainer: {},
  selected: {},
})

import { useMutation } from '@apollo/react-hooks'
import gql from 'graphql-tag'
import React, { useCallback, useState } from 'react'
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import ProductDetailItem from '../components/ProductDetailItem'
import { fontFamily } from '../utils/constants'

const ADD_CART_ITEM = gql`
  mutation AddCartItem(
    $productId: Int!
    $description: Int!
    $qty: Int
    $cookingState: string
    $bread: string
    $seasonings: string
    $addons: string
    $price: Int
  ) {
    addCartItem(
      productId: $productId
      description: $description
      qty: $qty
      bread: $bread
      seasonings: $seasonings
      addons: $addons
      price: $price
    ) @client
  }
`

export default props => {
  const [addCartItem] = useMutation(ADD_CART_ITEM)

  const [details, setDetails] = useState(null)
  const onItemSelectedCallback = useCallback(
    (key, description, price) => () => {
      let detailsCopy = {}
      if (details) {
        detailsCopy = details
      }
      const newDetails = { ...detailsCopy, [key]: { description, price } }
      setDetails(newDetails)
    },
    [],
  )
  const cancelCallback = useCallback(() => {
    props.onCancelProductDetails()
  }, [])

  const continueCallback = useCallback(() => {
    addCartItem({
      variables: {
        productId: props.productId,
        description: props.productDescription,
        cookingState: details.cookingState,
        bread: details.bread,
        seasonings: details.seasonings,
        addons: details.addons,
        qty: 1,
        price:
          props.producePrice +
          (details &&
            Object.values(details).reduce(
              (acc, curr: any) => acc + curr.price,
              [],
            )),
      },
    })

    props.onContinueProductDetails()
  }, [])

  const {
    descripcion,
    tiposCocciones,
    tiposPanes,
    aderezos,
    agregados,
  } = props.product
  return (
    <Modal animationType='slide' transparent={true} visible={props.visible}>
      <View style={[styles.container]}>
        <ScrollView style={[props.style]}>
          {tiposCocciones && tiposCocciones.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key='cookingState'
                priceStyle={{}}
                itemsStyle={{}}
                items={tiposCocciones}
                title={`Cómo querés la cocción de tu ${descripcion}? `}
                image={require('../../assets/imgs/imgTCocciones.png')}
                onItemSelected={onItemSelectedCallback}
              />
            </View>
          )}
          {tiposPanes.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key='bread'
                priceStyle={{}}
                itemsStyle={{}}
                items={tiposPanes}
                title='Qué tipo de pan querés en tu pedido?'
                image={require('../../assets/imgs/imgTPanes.png')}
              />
            </View>
          )}
          {aderezos.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key='seasonings'
                priceStyle={{}}
                itemsStyle={{}}
                items={aderezos}
                free
                title='Querés ponerle un aderezo?'
                image={require('../../assets/imgs/imgAderezos.png')}
              />
            </View>
          )}
          {agregados.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key='addons'
                priceStyle={{}}
                itemsStyle={{}}
                items={agregados}
                title='Querés sumar algún agregado?'
                image={require('../../assets/imgs/imgAgregados.png')}
              />
            </View>
          )}
        </ScrollView>
      </View>
      <TouchableOpacity onPress={cancelCallback} style={[styles.back]}>
        <Text>VOLVER</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={continueCallback} style={[styles.continue]}>
        <Text>CONTINUAR ></Text>
      </TouchableOpacity>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    backgroundColor: 'white',
    width: Dimensions.get('window').width * 0.8,
    height: Dimensions.get('window').height * 0.8,
    alignSelf: 'center',
    marginTop: 20,
    borderColor: '#5d1215',
    borderWidth: 10,
  },

  detailsContainer: {
    paddingVertical: 20,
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
  back: {},
  continue: {},
})

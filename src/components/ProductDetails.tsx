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
import { isANumber } from '../utils/functions'

const ADD_CART_ITEM = gql`
  mutation AddCartItem(
    $productId: Int!
    $description: Int!
    $qty: Int
    $cookedState: string
    $bread: string
    $seasonings: string
    $addons: string
    $price: Float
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
  const cancelCallback = useCallback(() => {
    props.onCancelProductDetails()
  }, [])

  const continueCallback = useCallback(() => {
    addCartItem({
      variables: {
        productId: props.productId,
        description: props.productDescription,
        cookedState: details.cookedState && details.cookedState.description,
        bread: details.bread && details.bread.description,
        seasonings: details.seasonings && details.seasonings.description,
        addons: details.addons && details.addons.description,
        qty: 1,
        price:
          props.productPrice +
          (details &&
            Object.values(details).reduce(
              (acc: number, curr: any) =>
                isANumber(curr.price) ? acc + parseFloat(curr.price) : 0,
              0,
            )),
      },
    })

    props.onContinueProductDetails()
  }, [details])

  const getModalHeight = useCallback(() => {
    const qtyProductDetails = [
      tiposCocciones,
      tiposPanes,
      aderezos,
      agregados,
    ].filter(detail => detail.length).length
    return qtyProductDetails * 130
  }, [])
  const onItemSelectedCallback = useCallback(
    (productDetailId, description, price) => {
      setDetails(prevDetails => {
        let detailsCopy = {}
        if (prevDetails) {
          detailsCopy = { ...prevDetails }
        }
        const newDetails = {
          ...detailsCopy,
          [productDetailId]: {
            description,
            price,
            __typename: productDetailId,
          },
        }
        return newDetails
      })
    },
    [],
  )

  const {
    descripcion,
    tiposCocciones,
    tiposPanes,
    aderezos,
    agregados,
  } = props.product
  return (
    <Modal animationType='slide' transparent={true} visible={props.visible}>
      <View style={[styles.container, { height: getModalHeight() }]}>
        <ScrollView style={[props.style]}>
          {tiposCocciones && tiposCocciones.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key='cookedState'
                productDetailId='cookedState'
                priceStyle={{}}
                itemsStyle={{}}
                items={tiposCocciones}
                title={`Cómo querés la cocción de tu ${descripcion}? `}
                image={require('../../assets/imgs/imgTCocciones.png')}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{ width: 40, height: 41 }}
              />
            </View>
          )}
          {tiposPanes.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                key='bread'
                productDetailId='bread'
                priceStyle={{}}
                itemsStyle={{}}
                items={tiposPanes}
                title='Qué tipo de pan querés en tu pedido?'
                image={require('../../assets/imgs/imgTPanes.png')}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{ width: 48, height: 44 }}
              />
            </View>
          )}
          {aderezos.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                multiselect
                key='seasonings'
                productDetailId='seasonings'
                priceStyle={{}}
                itemsStyle={{}}
                items={aderezos}
                free
                title='Querés ponerle un aderezo?'
                image={require('../../assets/imgs/imgAderezos.png')}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{ width: 40, height: 54 }}
                none='Sin Aderezo'
              />
            </View>
          )}
          {agregados.length > 0 && (
            <View style={styles.detailsContainer}>
              <ProductDetailItem
                multiselect
                key='addons'
                productDetailId='addons'
                priceStyle={{}}
                itemsStyle={{}}
                items={agregados}
                title='Querés sumar algún agregado?'
                image={require('../../assets/imgs/imgAgregados.png')}
                onItemSelected={onItemSelectedCallback}
                productImageStyle={{
                  width: 43,
                  height: 44,
                }}
              />
            </View>
          )}
        </ScrollView>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            onPress={cancelCallback}
            style={[styles.backContainer]}>
            <Text style={styles.back}>VOLVER</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={continueCallback}
            style={[styles.continueContainer]}>
            <Text style={styles.continue}>CONTINUAR ></Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    backgroundColor: 'white',
    width: Dimensions.get('window').width * 0.85,
    marginTop: 20,
    marginHorizontal: 30,
    borderColor: '#5d1215',
    borderWidth: 10,
  },

  detailsContainer: {
    paddingVertical: 10,
  },

  priceText: {
    fontFamily: fontFamily.goboldBold,
    fontSize: 11,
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
  buttonsContainer: {
    flexDirection: 'row',
  },
  backContainer: {
    flex: 1,
    backgroundColor: '#efc33e',
    borderBottomLeftRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
  },
  continueContainer: {
    flex: 2,
    backgroundColor: '#3f0913',
    borderBottomRightRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
  },
  back: { fontFamily: fontFamily.goboldBold, color: 'white', fontSize: 16 },
  continue: { fontFamily: fontFamily.goboldBold, color: 'white', fontSize: 16 },
})

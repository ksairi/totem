import { useMutation } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React, { useCallback } from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'

const UPDATE_CART_ITEM_QTY = gql`
  mutation UpdateCartItem(
    $id: Int!
    $qty: Int!
    $description: string
    $__typename: string
  ) {
    updateCartItem(
      id: $id
      qty: $qty
      description: $description
      __typename: $__typename
    ) @client
  }
`
const REMOVE_CART_ITEM = gql`
  mutation RemoveCartItem($id: Int!) {
    removeCartItem(id: $id) @client
  }
`

export default props => {
  const [updateCartItem] = useMutation(UPDATE_CART_ITEM_QTY)
  const [removeCartItem] = useMutation(REMOVE_CART_ITEM)
  const updateCartItemCallback = useCallback(
    cartItem => () => {
      updateCartItem({
        variables: {
          id: cartItem.id,
          qty: cartItem.qty,
          description: cartItem.description,
          __typename: cartItem.__typename,
        },
      })
    },
    [],
  )
  const removeCartIemCallback = useCallback(
    id => () => {
      removeCartItem({ variables: { id } })
    },
    [],
  )
  return (
    <View style={[styles.container, props.style]}>
      {props.cartItems &&
        props.cartItems.map(cartItem => (
          <View key={cartItem.id} style={[styles.cartItemContainer]}>
            {cartItem.qty && (
              <TouchableOpacity
                onPress={updateCartItemCallback({
                  ...cartItem,
                  qty: cartItem.qty - 1,
                })}>
                <Image
                  style={{ width: 30, height: 30 }}
                  source={require('../../assets/imgs/buttonMinus.png')}
                />
              </TouchableOpacity>
            )}

            <Text>{cartItem.qty}</Text>
            <TouchableOpacity
              onPress={updateCartItemCallback({
                ...cartItem,
                qty: cartItem.qty + 1,
              })}>
              <Image
                style={{ width: 30, height: 30 }}
                source={require('../../assets/imgs/buttonPlus.png')}
              />
            </TouchableOpacity>
            <Text>{cartItem.description}</Text>
            {cartItem.cookedState && (
              <Text>COCCION: {cartItem.cookedState}</Text>
            )}
            {cartItem.bread && <Text>PAN: {cartItem.bread}</Text>}
            {cartItem.addons && <Text>AGREGADO: {cartItem.bread}</Text>}
            <TouchableOpacity onPress={removeCartIemCallback(cartItem.id)}>
              <Text>X</Text>
            </TouchableOpacity>
          </View>
        ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cartItemContainer: { marginRight: 5, flexDirection: 'row' },
})

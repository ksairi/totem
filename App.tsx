import { ApolloProvider } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import ApolloClient from 'apollo-boost'
import { InMemoryCache } from 'apollo-cache-inmemory'
import * as Font from 'expo-font'
import { useEffect, useState } from 'react'
import React from 'react'
import { ActivityIndicator } from 'react-native'
import AppNavigationContainer from './src/navigation/AppNavigationContainer'
import NavigationService from './src/navigation/NavigationService'
import { fontFamily } from './src/utils/constants'
import { getMainServerUrl } from './src/utils/functions'

let nextTodoId = 0
const inMemoryCache = new InMemoryCache()
const data = {
  cartItems: [],
}
inMemoryCache.writeData({ data })
const client = new ApolloClient({
  uri: getMainServerUrl(),
  cache: inMemoryCache,
  resolvers: {
    Mutation: {
      addCartItem: (
        _,
        {
          productId,
          qty,
          description,
          price,
          cookedState = null,
          bread = null,
          seasonings = null,
          addons = null,
        },
        { cache },
      ) => {
        const query = gql`
          query GetCartItems {
            cartItems @client {
              id
              productId
              qty
              description
              cookedState
              bread
              addons
              price
              seasonings
            }
          }
        `
        const { cartItems } = cache.readQuery({ query })
        const index = cartItems.findIndex(
          cartItem => cartItem.productId === productId,
        )
        if (index >= 0) {
          const updadatedCartItems = Object.assign([...cartItems], {
            [index]: { ...cartItems[index], qty: cartItems[index].qty + 1 },
          })
          // tslint:disable-next-line: no-shadowed-variable
          const data = {
            cartItems: updadatedCartItems,
          }

          cache.writeData({ data })
        } else {
          const newCartItem = {
            id: ++nextTodoId,
            productId,
            qty,
            description,
            cookedState,
            bread,
            addons,
            price,
            seasonings,
            __typename: 'CartItem',
          }
          // tslint:disable-next-line: no-shadowed-variable
          const data = {
            cartItems: [newCartItem, ...cartItems],
          }
          cache.writeData({ data })

          return newCartItem
        }
      },
      updateCartItem: (
        _,
        {
          id,
          qty,
          description = null,
          cookedState = null,
          bread = null,
          addons = null,
          price = null,
          seasonings = null,
          __typename = null,
        },
        { cache },
      ) => {
        const query = gql`
          query GetCartItems {
            cartItems @client {
              id
              qty
              description
              price
              cookedState
              bread
              addons
              seasonings
              __typename
            }
          }
        `
        const { cartItems } = cache.readQuery({ query })
        // tslint:disable-next-line: no-shadowed-variable
        let updatedCartItems = null
        let cartItemToUpdate = null
        if (qty > 0) {
          cartItemToUpdate = {
            id,
            qty,
            description,
            cookedState,
            bread,
            addons,
            seasonings,
            price,
            __typename,
          }

          updatedCartItems = cartItems.map(cartItem =>
            cartItem.id === id ? cartItemToUpdate : cartItem,
          )
        } else {
          updatedCartItems = cartItems.filter(cartItem => cartItem.id !== id)
        }
        cache.writeData({ data: { cartItems: updatedCartItems } })
        return cartItemToUpdate
      },
      removeCartItem: (_, { id }, { cache }) => {
        const query = gql`
          query GetCartItems {
            cartItems @client {
              id
              qty
              description
              cookedState
              bread
              addons
              price
              seasonings
            }
          }
        `
        const { cartItems } = cache.readQuery({ query })
        const updatedCartItems = cartItems.filter(
          cartItem => cartItem.id !== id,
        )

        // tslint:disable-next-line: no-shadowed-variable
        const data = {
          cartItems: updatedCartItems,
        }
        cache.writeData({ data })
        return null
      },
      cancelCart: (_, __, { cache }) => {
        // tslint:disable-next-line: no-shadowed-variable
        const data = {
          cartItems: [],
        }
        cache.writeData({ data })
        return null
      },
    },
  },
})

client.onResetStore(async () => inMemoryCache.writeData({ data }))

export default () => {
  const [fontsLoaded, setFontsLoaded] = useState(false)
  useEffect(() => {
    const fetchFonts = async () => {
      await Font.loadAsync({
        [fontFamily.fontanaLight]: require('./assets/fonts/fontana-light.otf'),
        [fontFamily.fontanaSemibold]: require('./assets/fonts/fontana-semibold.otf'),
        [fontFamily.goboldBold]: require('./assets/fonts/gobold-bold.ttf'),
      })
      setFontsLoaded(true)
    }
    fetchFonts()
  }, [])
  if (!fontsLoaded) {
    return <ActivityIndicator size='large' color='#0000ff' />
  }
  return (
    <ApolloProvider client={client}>
      <AppNavigationContainer
        ref={navigatorRef => {
          NavigationService.setTopLevelNavigator(navigatorRef)
        }}
      />
    </ApolloProvider>
  )
}

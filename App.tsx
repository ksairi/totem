import { ApolloProvider } from '@apollo/react-hooks'
import ApolloClient from 'apollo-boost'
import * as Font from 'expo-font'
import React from 'react'
import { useEffect, useState } from 'react'
import { ActivityIndicator } from 'react-native'
import AppNavigationContainer from './src/navigation/AppNavigationContainer'
import NavigationService from './src/navigation/NavigationService'
import { fontFamily } from './src/utils/constants'
import { getMainServerUrl } from './src/utils/functions'

const client = new ApolloClient({
  uri: getMainServerUrl(),
})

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

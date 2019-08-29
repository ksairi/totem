import { ApolloProvider } from '@apollo/react-hooks'
import ApolloClient from 'apollo-boost'
import React from 'react'
import AppNavigationContainer from './src/navigation/AppNavigationContainer'
import NavigationService from './src/navigation/NavigationService'

const client = new ApolloClient({
  uri: 'https://32ypr38l61.sse.codesandbox.io',
})

export default () => {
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

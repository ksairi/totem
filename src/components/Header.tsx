import Constants from 'expo-constants'
import React from 'react'
import { Dimensions, Image, StyleSheet, View } from 'react-native'

export default props => (
  <View style={[styles.container, props.style]}>
    <Image
      source={require('../../assets/imgs/header.jpg')}
      style={{ width: Dimensions.get('window').width, height: 30 }}
    />
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Constants.statusBarHeight,
  },
})

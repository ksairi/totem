import Constants from 'expo-constants'
import React from 'react'
import { Dimensions, StyleSheet, View } from 'react-native'
import AutoHeightImage from 'react-native-auto-height-image'

export default props => (
  <View style={[styles.container, props.style]}>
    <AutoHeightImage
      source={require('../../assets/imgs/footer.png')}
      width={Dimensions.get('window').width}
    />
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Constants.statusBarHeight,
  },
})

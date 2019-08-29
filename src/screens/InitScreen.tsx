import React from 'react'
import { Image, Text, TouchableOpacity } from 'react-native'

const onPress = navigation => () => {
  navigation.navigate('HomeScreen')
}
export default ({ navigation }) => {
  return (
    <TouchableOpacity onPress={onPress(navigation)}>
      <Image source={{ uri: 'http://gggf.com' }} />
      <Text>BIENVENIDO</Text>
      <Text>TOCCA LA PANTALLA PARA HACER TU PEDIDO</Text>
    </TouchableOpacity>
  )
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// })

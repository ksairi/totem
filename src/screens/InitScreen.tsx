import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React from 'react'
import {
  ActivityIndicator,
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import Error from './../components/Error'

const GET_DESTACADOS = gql`
  {
    destacados {
      id
      nombre
      urlFoto
      productoAVender {
        nombre
      }
    }
  }
`
const onPressImg = (navigation, section) => () => {
  navigation.navigate('HomeScreen', { section })
}

const onPressScreen = navigation => () => {
  navigation.navigate('HomeScreen')
}

const getWelcomeComponent = () => (
  <View style={styles.welcomeContainer}>
    <Text>BIENVENIDO</Text>
    <Text>TOCCA LA PANTALLA PARA HACER TU PEDIDO</Text>
  </View>
)

const showDestacados = (destacados, navigation) => {
  if (destacados && destacados.length > 0) {
    const destacado = destacados[0]
    return (
      <TouchableOpacity
        style={styles.container}
        onPress={onPressScreen(navigation)}>
        <TouchableOpacity
          key={destacado.id}
          onPress={onPressImg(navigation, destacado.productoAVender.nombre)}>
          <ImageBackground
            style={styles.img}
            source={{ uri: destacado.urlFoto }}
          />
        </TouchableOpacity>
        {getWelcomeComponent()}
      </TouchableOpacity>
    )
  }

  if (!destacados || destacados.length === 0) {
    return getWelcomeComponent()
  }
}
export default ({ navigation }) => {
  const { loading, error, data } = useQuery(GET_DESTACADOS)
  if (error) {
    return <Error />
  }
  return loading ? (
    <ActivityIndicator size='large' color='#0000ff' />
  ) : (
    showDestacados(data.destacados, navigation)
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeContainer: {},
  img: {
    width: Dimensions.get('window').width - 70,
    height: Dimensions.get('window').height - 150,
  },
})

import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React from 'react'
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { fontFamily } from '../utils/constants'

import { getImageUrl } from '../utils/functions'
import Error from './../components/Error'

const GET_DESTACADOS = gql`
  {
    destacados {
      id
      descripcion
      grupoProducto {
        descripcion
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
    <Text
      style={{
        fontFamily: fontFamily.goboldBold,
        fontSize: 20,
        paddingBottom: 5,
      }}>
      BIENVENIDO
    </Text>
    <Text style={{ fontFamily: fontFamily.goboldBold, fontSize: 14 }}>
      TOCA LA PANTALLA PARA HACER TU PEDIDO
    </Text>
  </View>
)

const showDestacados = (destacados, navigation) => {
  if (destacados && destacados.length > 0) {
    const destacado = destacados[0]
    return (
      <TouchableOpacity
        style={styles.container}
        onPress={onPressScreen(navigation)}>
        <Header style={{ flex: 0.5 }} />
        <TouchableOpacity
          key={destacado.id}
          onPress={onPressImg(navigation, destacado.grupoProducto.descripcion)}
          style={styles.imgContainer}>
          <ImageBackground
            style={styles.img}
            source={{
              uri: getImageUrl(destacado.id, destacado.descripcion, 'png'),
            }}>
            <Image
              style={{
                width: 75,
                height: 75,
                alignSelf: 'flex-end',
              }}
              source={require('../../assets/imgs/logo.png')}
            />
          </ImageBackground>
        </TouchableOpacity>
        {getWelcomeComponent()}
        <Footer style={{ flex: 0.3 }} />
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
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeContainer: {
    flex: 0.5,
  },
  img: {
    width: Dimensions.get('window').width - 20,
    height: Dimensions.get('window').height - 150,
    justifyContent: 'flex-end',
    paddingRight: 30,
  },
  imgContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    overflow: 'hidden',
  },
})

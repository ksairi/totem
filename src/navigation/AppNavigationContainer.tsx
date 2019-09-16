import { createAppContainer, createStackNavigator } from 'react-navigation'
import HomeScreen from '../screens/HomeScreen'
import InitScreen from '../screens/InitScreen'

export default createAppContainer(
  createStackNavigator(
    {
      InitScreen,
      HomeScreen,
    },
    {
      headerMode: 'none',
    },
  ),
)

import { createAppContainer, createStackNavigator } from "react-navigation";
import CheckoutScreen from "../screens/CheckoutScreen";
import HomeScreen from "../screens/HomeScreen";
import InitScreen from "../screens/InitScreen";
import PayByCardScreen from "../screens/PayByCardScreen";
import PayByCashScreen from "../screens/PayByCashScreen";
import PayByQRScreen from "../screens/PayByQRScreen";

export default createAppContainer(
  createStackNavigator(
    {
      InitScreen,
      HomeScreen,
      CheckoutScreen,
      PayByCashScreen,
      PayByCardScreen,
      PayByQRScreen,
    },
    {
      headerMode: "none",
    }
  )
);

import gql from "graphql-tag";

export const ADD_PRODUCT_TO_CART = gql`
  mutation AddCartItem(
    $productId: Int
    $description: Int
    $qty: Int
    $cookedState: string
    $breadId: Int
    $bread: string
    $seasoningIds: string
    $seasonings: string
    $addonIds: string
    $addons: string
    $friesId: sting
    $friesAddonId: Int
    $fries: sting
    $drinkId: Int
    $drinkSizeId: Int
    $drink: string
    $dessertId: Int
    $dessert: string
    $price: Float
  ) {
    addCartItem(
      productId: $productId
      description: $description
      qty: $qty
      breadId: $breadId
      bread: $bread
      seasoningIds: $seasoningIds
      seasonings: $seasonings
      addonIds: $addonIds
      addons: $addons
      friesId: $friesId
      friesAddonId: $friesAddonId
      fries: $fries
      drinkId: $drinkId
      drinkSizeId: $drinkSizeId
      drink: $drink
      dessertId: $dessertId
      dessert: $dessert
      price: $price
    ) @client
  }
`;

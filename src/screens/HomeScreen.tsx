import { useQuery } from "@apollo/react-hooks";
import { gql } from "apollo-boost";
import React, { useCallback, useState } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import Cart from "../components/Cart";
import Categories from "../components/Categories";
import Divider from "../components/Divider";
import FriesDrinksDesserts from "../components/FriesDrinksDesserts";
import Header from "../components/Header";
import ProductDetails from "../components/ProductDetails";
import Products from "../components/Products";
import Promotions from "../components/Promotions";
import Specials from "components/Specials";
import { colors, commonStyles, fontFamily } from "../utils/constants";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flex: 2,
    width: Dimensions.get("window").width,
  },
});

const GET_PROMOTIONS = gql`
  {
    promociones {
      id
      descripcion
    }
  }
`;

const GET_CART_ITEMS = gql`
  {
    cartItems @client {
      id
      qty
      description
      cookedState
      bread
      addons
      price
      seasoningIds
      seasonings
      fries
      drink
      dessert
    }
  }
`;

export default ({ navigation }) => {
  const { loading: loadingPromotions, data: promotionsData } = useQuery(
    GET_PROMOTIONS
  );
  const { loading: loadingCartItems, data: cartItemsData } = useQuery(
    GET_CART_ITEMS
  );
  const [categorySelected, setCategorySelected] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showFDDscreen, setShowFDDscreen] = useState(false);

  const categoryOnPress = useCallback((grupoProducto) => {
    setCategorySelected(grupoProducto);
  }, []);
  const onProductSelected = useCallback((product) => {
    setSelectedProduct(product);
  }, []);

  const onCancelProductDetails = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const onContinueProductDetails = useCallback(() => {
    setSelectedProduct(null);
    setShowFDDscreen(true);
  }, []);
  const onCancelFDD = useCallback(() => {
    setShowFDDscreen(false);
  }, []);

  const dimOpacity = useCallback(() => selectedProduct || showFDDscreen, [
    selectedProduct,
    showFDDscreen,
  ]);

  const clearCategorySelected = () => {
    setCategorySelected(null);
  };
  const goToCheckout = () => {
    clearCategorySelected();
    navigation.navigate("CheckoutScreen");
  };

  return (
    <View
      style={[
        { flex: 1 },
        selectedProduct ? { backgroundColor: colors.dim } : {},
      ]}
    >
      <Header
        style={{ flex: 1.3 }}
        imageStyle={{ height: 80 }}
        logoStyle={{ top: -50 }}
        showLogo
        dimOpacity={dimOpacity()}
      />
      <View
        style={[
          { paddingHorizontal: commonStyles.commonHPadding },
          styles.container,
        ]}
      >
        <View style={{ paddingRight: 10, flex: 0.3 }}>
          <Categories
            style={{}}
            onCategorySelected={categoryOnPress}
            dimOpacity={dimOpacity()}
            categorySelected={categorySelected}
          />
        </View>
        <Divider
          style={[
            { flex: 0.02, height: 250 },
            dimOpacity() ? commonStyles.dimpOpacity : null,
          ]}
        />
        {categorySelected ? (
          <Products
            style={{
              flex: 1,
              top: -120,
              height: 400,
            }}
            products={categorySelected.productos}
            onProductSelected={onProductSelected}
            dimOpacity={dimOpacity()}
          />
        ) : (
          <View style={{ flex: 1, top: -70 }}>
            <Specials style={{}} />
          </View>
        )}
      </View>
      {!categorySelected && !loadingPromotions && promotionsData ? (
        <View>
          <Text
            style={{
              fontFamily: fontFamily.goboldBold,
              fontSize: 19,
              paddingHorizontal: commonStyles.commonHPadding,
            }}
          >
            PROMOCIONES
          </Text>
          <Image
            style={{ width: Dimensions.get("window").width, height: 25 }}
            source={require("../../assets/imgs/footer.png")}
          />
          <Promotions data={promotionsData.promociones} />
          <Image
            style={{ width: Dimensions.get("window").width, height: 5 }}
            source={require("../../assets/imgs/header.jpg")}
          />
        </View>
      ) : (
        <>
          <Text
            style={[
              {
                fontFamily: fontFamily.goboldBold,
                fontSize: 19,
                paddingHorizontal: commonStyles.commonHPadding,
              },

              dimOpacity() ? commonStyles.dimpOpacity : null,
            ]}
          >
            TU PEDIDO
          </Text>
          <Image
            style={[
              { width: Dimensions.get("window").width, height: 25 },
              dimOpacity() ? commonStyles.dimpOpacity : null,
            ]}
            source={require("../../assets/imgs/footer.png")}
          />
        </>
      )}

      {!loadingCartItems && cartItemsData.cartItems.length > 0 ? (
        <>
          <Cart
            viewStyle={{
              flex: 0.6,
              paddingHorizontal: commonStyles.commonHPadding,
              marginTop: 10,
            }}
            cartItems={cartItemsData.cartItems}
            dimOpacity={dimOpacity()}
            goToCheckout={goToCheckout}
            showCheckoutButtons
            clearCategorySelected={clearCategorySelected}
          />
          <Image
            style={{ width: Dimensions.get("window").width, height: 5 }}
            source={require("../../assets/imgs/header.jpg")}
          />
        </>
      ) : (
        categorySelected && (
          <Text
            style={[
              {
                fontFamily: fontFamily.fontanaSemibold,
                alignSelf: "center",
                padding: 20,
              },
              dimOpacity ? commonStyles.dimpOpacity : null,
            ]}
          >
            Pedido Vacío
          </Text>
        )
      )}

      {selectedProduct && (
        <ProductDetails
          productId={selectedProduct.id}
          productDescription={selectedProduct.descripcion}
          productPrice={selectedProduct.precio}
          visible={!!selectedProduct}
          product={selectedProduct}
          onCancelProductDetails={onCancelProductDetails}
          onContinueProductDetails={onContinueProductDetails}
        />
      )}
      {showFDDscreen && (
        <FriesDrinksDesserts
          visible={!!showFDDscreen}
          onCancelFDD={onCancelFDD}
        />
      )}
    </View>
  );
};

import { Dimensions } from "react-native";

export const fontFamily = {
  fontanaLight: "fontana-light",
  fontanaSemibold: "fontana-semibold",
  goboldBold: "gobold-bold",
};
export const colors = {
  dim: "rgba(0,0,0,0.5)",
  selected: "#5d1215",
  backgroundSelected: "#ebc03d",
};
export const commonStyles = {
  commonHPadding: 10,
  modal: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    backgroundColor: "white",
    width: Dimensions.get("window").width * 0.85,
    marginTop: 10,
    marginHorizontal: 30,
    borderColor: colors.selected,
    borderWidth: 10,
    height: Dimensions.get("window").height * 0.75,
  },
  dimpOpacity: {
    opacity: 0.3,
  },
};

export const mercadoPagoQRUrl =
  "https://www.mercadopago.com/instore/merchant/qr/4679842/660968b247304764a4137d3c3e219dc2b1b742cc67074580a09e6f9d6d4463d6.png";

export const mercadoPagoData = {
  userId: 5407293,
  externalId: "CAJA0001",
  accessToken:
    "APP_USR-8733710145046206-121015-cf80df0d98842c1de6b5f39705c9d0e9-498975690",
  notificationServerUrl: "",
};

/* eslint-disable camelcase */

import { mercadoPagoData } from "../utils/constants";
export const getMainServerUrl = () =>
  __DEV__ ? `http://localhost:4002` : "http://production.com:4002";

export const getImageServerUrl = () =>
  __DEV__
    ? `http://localhost:4001/imgs/`
    : "http://production.imageserver.com:4001";

export const getImageUrl = (id: number, name: string, ext: string) =>
  getImageServerUrl()
    .concat(encodeURI(name))
    .concat(id.toString())
    .concat(".")
    .concat(ext);

export const isANumber = (num: string) => !isNaN(parseInt(num, 10));

export const createMercadoPagoQROrder = async (cartItems) => {
  const items = cartItems.map(
    ({ id, description, qty, price, fries, drink, dessert }) => ({
      id,
      title: description,
      currency_id: "ARS",
      unit_price: qty * price,
      quantity: qty,
      description: description || fries || drink || dessert,
    })
  );
  console.log(
    `https://api.mercadopago.com/mpmobile/instore/qr/${mercadoPagoData.userId}/${mercadoPagoData.externalId}?access_token=${mercadoPagoData.accessToken}`
  );
  console.log(
    JSON.stringify({
      external_reference: "Factura-0001",
      notification_url: mercadoPagoData.notificationServerUrl,
      sponsor_id: mercadoPagoData.userId,
      items,
    })
  );
  return fetch(
    `
  https://api.mercadopago.com/mpmobile/instore/qr/${mercadoPagoData.userId}/${mercadoPagoData.externalId}?access_token=${mercadoPagoData.accessToken}`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        external_reference: "Factura-0001",
        notification_url: mercadoPagoData.notificationServerUrl,
        sponsor_id: mercadoPagoData.userId,
        items,
      }),
    }
  );
};
export const cancelMercadoPagoQROrder = () =>
  fetch(
    `https://api.mercadopago.com/mpmobile/instore/qr/${mercadoPagoData.userId}/${mercadoPagoData.externalId}?access_token=${mercadoPagoData.accessToken}`,
    { method: "DELETE" }
  );

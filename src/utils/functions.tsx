import { Platform } from 'react-native'
export const getMainServerUrl = () =>
  __DEV__
    ? `http://${isDebuggingEnabled ? 'localhost' : getLocalHost()}:4000`
    : 'http://production.com:4000'

export const getImageServerUrl = () =>
  __DEV__
    ? `http://${getLocalHost()}:4001/imgs/`
    : 'http://production.imageserver.com:4001'

const getLocalHost = () =>
  Platform.OS === 'android' ? '10.0.2.2' : 'localhost'

export const isDebuggingEnabled = typeof atob !== 'undefined'

export const getImageUrl = (id: number, name: string, ext: string) =>
  getImageServerUrl()
    .concat(encodeURI(name))
    .concat(id.toString())
    .concat('.')
    .concat(ext)

export const isANumber = (num: string) => !isNaN(parseInt(num, 10))

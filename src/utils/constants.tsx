import { Dimensions } from 'react-native'

export const fontFamily = {
  fontanaLight: 'fontana-light',
  fontanaSemibold: 'fontana-semibold',
  goboldBold: 'gobold-bold',
}
export const colors = {
  dim: 'rgba(0,0,0,0.5)',
  selected: '#5d1215',
  backgroundSelected: '#ebc03d',
}
export const commonStyles = {
  commonHPadding: 10,
  modal: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    backgroundColor: 'white',
    width: Dimensions.get('window').width * 0.85,
    marginTop: 10,
    marginHorizontal: 30,
    borderColor: colors.selected,
    borderWidth: 10,
    height: Dimensions.get('window').height * 0.75,
  },
  dimpOpacity: {
    opacity: 0.3,
  },
}

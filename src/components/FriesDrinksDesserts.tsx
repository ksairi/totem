import React from 'react'
import { Modal, View } from 'react-native'
import Fries from '../components/Fries'
import { commonStyles } from '../utils/constants'

export default props => {
  return (
    <Modal animationType='slide' transparent={true} visible={props.visible}>
      <View style={[commonStyles.modal]}>
        <Fries />
        {/* <Drinks />
        <Desserts /> */}
      </View>
    </Modal>
  )
}

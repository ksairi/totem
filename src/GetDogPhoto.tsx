import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React, { useCallback } from 'react'
import { Button, Image, Text, View } from 'react-native'

const GET_DOG_PHOTO = gql`
  query Dog($breed: String!) {
    dog(breed: $breed) {
      id
      displayImage
    }
  }
`

export default ({ breed }) => {
  const { loading, error, data, refetch } = useQuery(GET_DOG_PHOTO, {
    variables: { breed },
    skip: !breed,
  })
  const callback = useCallback(() => refetch(), [])
  if (loading) {
    return <Text>Loading</Text>
  }

  if (error != null) {
    return <Text>`Error! ${error}`</Text>
  }

  return (
    <View>
      {data && data.dog && (
        <Image
          source={{ uri: data.dog.displayImage }}
          style={{ height: 100, width: 100 }}
        />
      )}
      <Button title='get photo' onPress={callback}>
        Refetch!
      </Button>
    </View>
  )
}

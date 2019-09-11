import { useQuery } from '@apollo/react-hooks'
import { gql } from 'apollo-boost'
import React from 'react'
import { useState } from 'react'
import { Picker, Text, View } from 'react-native'
import GetDogPhoto from './GetDogPhoto'

const GET_DOGS = gql`
  {
    dogs {
      id
      breed
    }
  }
`

const onBreedSelected = (setSelectedBreed: (param: any) => void) => (
  dog: any,
) => {
  setSelectedBreed(dog)
}

export default () => {
  const { loading, error, data } = useQuery(GET_DOGS)
  const [selectedBreed, setSelectedBreed] = useState(null)
  if (loading) {
    return <Text>Loading...</Text>
  }
  if (error != null) {
    return <Text>`Error! ${error.message}`</Text>
  }
  return (
    <View>
      <Picker
        selectedValue={selectedBreed}
        style={{ height: 50, width: 100 }}
        onValueChange={onBreedSelected(setSelectedBreed)}>
        {data.dogs.map((dog: any) => (
          <Picker.Item key={dog.breed} label={dog.breed} value={dog.breed} />
        ))}
      </Picker>
      {selectedBreed && <GetDogPhoto breed={selectedBreed} />}
    </View>
  )
}

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Title from './Title'

const GameScreen = () => {
  return (
    <View style={styles.screen} >
      <Title>Oppononet's idea</Title>
      {/*GUESS*/}

      <View>
        <Text>Higher or Lower ?</Text>
        {/*+-*/}
      </View>

      {/*<View>Log rounds</View>*/}
    </View>
  )
}

export default GameScreen

const styles = StyleSheet.create({
  screen:{
   
    padding:50 
  },
})
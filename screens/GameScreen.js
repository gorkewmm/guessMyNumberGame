import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Title from '../components/ui/Title'
import NumberContainer from '../components/game/NumberContainer'
import PrimaryButton from '../components/ui/PrimaryButton'
import Card from '../components/ui/Card'
import InstructionText from '../components/ui/InstructionText'
import Logs from '../components/ui/Logs'
import Ionicons from '@expo/vector-icons/Ionicons';

function generateRandomBetween(max, min, realNumber) {

  const random = Math.floor(Math.random() * (max - min)) + min
  if (realNumber == random) {
    return generateRandomBetween(max, min, realNumber)
  } else {
    return random
  }
}

let minBoundry = 1
let maxBoundry = 100


const GameScreen = ({ enteredInput, ongameOver,array, addGuessRounds }) => {

  const initalGuess = generateRandomBetween(1, 100, enteredInput)
  const [currentGuess, setCurrentGuess] = useState(initalGuess)

  useEffect(() => {
    if (currentGuess === enteredInput) {
      ongameOver()
    }
  }
    , [currentGuess, enteredInput, ongameOver])

  
  useEffect(()=>{
    minBoundry= 1;
    maxBoundry= 100
  },[])

  function nextGuessHandler(direction) {
    if (
      (direction === "lower" && currentGuess < enteredInput)
      ||
      ((direction === "higher" && currentGuess > enteredInput))) {
      {
        Alert.alert("Do not lie", "You know that this is wrong. . . ",
          [{ text: "sorry", style: "cancel" }])
        return
      }
    }


    if (direction === "lower") {
      maxBoundry = currentGuess
    } else {
      minBoundry = currentGuess + 1
    }


    console.log(minBoundry, maxBoundry)
    const newRndNumber = generateRandomBetween(maxBoundry, minBoundry, currentGuess)
    setCurrentGuess(newRndNumber)

    addGuessRounds(currentGuess)
  }

  return (
    <View style={styles.screen} >
      <Title>Oppononet's idea</Title>

      <View style={{marginLeft:-20,marginRight:-20}} >
        <NumberContainer>{currentGuess}</NumberContainer>

        <Card>
          <InstructionText>Higher or Lower?</InstructionText>

          <View style={styles.buttonsContainer} >
            <View style={styles.buttonContainer}>
              <PrimaryButton onPress={() => nextGuessHandler("lower")}><Ionicons name="remove" size={20} color="white" /></PrimaryButton>
            </View>

            <View style={styles.buttonContainer}>
              <PrimaryButton onPress={() => nextGuessHandler("higher")} ><Ionicons name="add-outline" size={20} color="whtie" /></PrimaryButton>
            </View>

          </View>
        </Card>
      </View>

      <Logs>
        <View style={styles.logHeader}>
          <Text style={{ fontSize: 30 }}>Logs</Text>
        </View>

        <View style={styles.numberLogs} >
          {array.map((v, i) => (
            <Text style={styles.text} key={i} >
              {v}
            </Text>
          ))}
        </View>
      </Logs>

    </View>
  )
}

export default GameScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 50
  },
  numberLogs: {
    flexWrap: "wrap",
    height: 350
  },
  logHeader: {
    alignItems: "center",
  },
  text: {
    fontSize: 30,
    padding: 10
  },
  buttonsContainer: {
    flexDirection: "row"
  },
  buttonContainer:{
    flex:1
  }
})
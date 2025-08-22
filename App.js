import { StatusBar } from 'expo-status-bar';
import { Alert, ImageBackground, SafeAreaView, StyleSheet, } from 'react-native';
import StartGameScreen from './screens/StartGameScreen';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import GameScreen from './screens/GameScreen';
import GameOverScreen from './screens/GameOverScreen';
import Colors from './constants/colors';
import { useFonts } from 'expo-font';
import AppLoading from 'expo-app-loading';


export default function App() {
  const [enteredInput, setEnteredInput] = useState()
  const [gameIsOver, setGameIsOver] = useState(true)

  const [array, setArray] = useState([])

  const [fontsLoaded] = useFonts({
    "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
    "open-sans-bold": require("./assets/fonts/OpenSans-Bold.ttf")

  })

  if (!fontsLoaded) {
    return <AppLoading />
  }

  function pickedNumberHandler(pickedNumber) {
    setEnteredInput(pickedNumber)
    setGameIsOver(false)
  }

  function gameOverHandler() {
    setGameIsOver(true)
  }


  let screen = <StartGameScreen onpickedNumber={pickedNumberHandler} />

  if (enteredInput) {
    screen = (
      <GameScreen enteredInput={enteredInput} ongameOver={gameOverHandler} array={array} addGuessRounds={addGuessRounds}/>
    )
  }

  if (gameIsOver && enteredInput) {
    screen = <GameOverScreen enteredInput={enteredInput} array={array} startNewGame={startNewGame} />
  }

  function addGuessRounds(guess){
    setArray((e)=>(
      [...e,guess]
    ))
  }

  function startNewGame(){
    setEnteredInput(null)
    setGameIsOver(true)
    setArray([])
  }

  return (

    <LinearGradient style={styles.rootScreen} colors={[Colors.primary700, Colors.accent500]} >
      <ImageBackground
        style={{ flex: 1 }}
        source={require("./assets/images/dice.jpg")}
        resizeMode="cover"
        imageStyle={styles.backgroundImage}
      >
        <SafeAreaView style={styles.rootScreen} >
          {screen}
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>


  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1
  },
  backgroundImage: {
    opacity: 0.15
  }
});

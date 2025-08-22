import { StyleSheet, TextInput, View, Alert } from 'react-native'
import React, { useState } from 'react'
import PrimaryButton from '../components/ui/PrimaryButton';
import Colors from '../constants/colors'
import Title from '../components/ui/Title';
import Card from '../components/ui/Card';
import InstructionText from '../components/ui/InstructionText';


const StartGameScreen = (props) => {
    const [userInput, setUserInput] = useState("")
    function resetHandler() {
        setUserInput("")
    }
    function confirmHandler() {
        const converted = parseInt(userInput)
        if (isNaN(converted) || converted <= 0 || converted > 99) {
            Alert.alert(
                "Geçersiz sayı",
                "Girilen değer 1 ile 99 arasında olmalı.",
                [{ text: "OK", style: 'destructive', onPress: resetHandler }]
            )
            return
        }

        props.onpickedNumber(converted)

        console.log(userInput)
    }


    return (
        <View style={styles.rootContainer} >
            <Title>Guess My Number</Title>
            <Card>
                <InstructionText>Enter a Number</InstructionText>
                <TextInput onChangeText={setUserInput} value={userInput} style={styles.numberInput} maxLength={2} keyboardType='number-pad' />

                <View style={styles.buttonsContainer} >
                    <View style={styles.buttonContainer} >
                        <PrimaryButton onPress={resetHandler}>Reset</PrimaryButton>
                    </View>

                    <View style={styles.buttonContainer} >
                        <PrimaryButton onPress={confirmHandler}>Confirm</PrimaryButton>
                    </View>
                </View>
            </Card>
        </View>
    )
}

export default StartGameScreen

const styles = StyleSheet.create({
    rootContainer:{
        flex:1,
        marginTop:100,
        alignItems:"center"
    },
    instructionText:{
        fontSize:20,   
        color:Colors.accent500,
    },
    inputContainer: {
        marginTop: 36,
        marginHorizontal: 24,
        padding: 16,
        borderRadius: 8,
        backgroundColor: Colors.primary800,
        elevation: 4,
        shadowColor: "#e104f1ff",
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        shadowOpacity: 0.25,
        flexDirection: "column",
        alignItems: "center",
    },
    numberInput: {
        height: 60,
        fontSize: 32,
        width: 60,
        textAlign: "center",
        borderBottomColor: Colors.accent500,
        borderBottomWidth: 2,
        color: Colors.accent500,
        marginVertical: 10,
        fontWeight: "bold",
    },
    buttonsContainer: {
        flexDirection: "row"
    },
    buttonContainer: {
        flex: 1,
    }
})
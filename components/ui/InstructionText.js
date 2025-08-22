import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Colors from '../../constants/colors'

const InstructionText = ({children}) => {
    return (
        <View>
            <Text style={styles.instructionText} >{children}</Text>
        </View>
    )
}

export default InstructionText

const styles = StyleSheet.create({
    instructionText:{
        fontFamily:"open-sans",
        fontSize:20,   
        color:Colors.accent500,
        marginBottom:15
    }
})
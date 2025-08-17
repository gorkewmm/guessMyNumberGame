import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Colors from '../constants/colors'

const Title = ({children}) => {
    return (
        <View>
            <Text style={styles.title}>{children}</Text>
        </View>
    )
}

export default Title

const styles = StyleSheet.create({
    title:{
    fontSize:20,
    fontWeight:"bold",
    textAlign:"justify",
    color: Colors.accent500,
    padding:20,
    borderWidth:2,
    borderColor: Colors.accent500
  }
})
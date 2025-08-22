import { StyleSheet, View } from 'react-native'
import React from 'react'
import Colors from '../../constants/colors'

const Card = ({ children }) => {
    return (
        <View style={styles.card} >
            {children}
        </View>
    )
}

export default Card

const styles = StyleSheet.create({
    card: {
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
})
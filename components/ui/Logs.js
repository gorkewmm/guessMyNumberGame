import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Logs = ({children}) => {
  return (
    <View style={styles.logContainer} >
      {children}
    </View>
  )
}

export default Logs

const styles = StyleSheet.create({
    logContainer: {
    flex: 1,
    width: "100%",
    borderWidth: 1,
    marginTop: 20
  },
})
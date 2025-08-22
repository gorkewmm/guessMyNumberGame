import { StyleSheet, Text, View } from 'react-native'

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
    fontFamily: "open-sans-bold",
    fontSize:20,
    textAlign:"center",
    color: "white",
    padding:20,
    borderWidth:2,
    borderColor: "white"
  }
})
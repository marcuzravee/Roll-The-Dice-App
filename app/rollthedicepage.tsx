import { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity} from "react-native";

export default function RollTheDicePage() {
   const [diceNumber, setDiceNumber] = useState(1);

   function rollDice(){
      const result = Math.floor(Math.random()* 6) + 1;
      setDiceNumber(result);
   }


function getDiceImage(){
   if (diceNumber === 1) return require("../assets/images/dice1.png");
   if (diceNumber === 2) return require("../assets/images/dice2.png"); 
   if (diceNumber === 3) return require("../assets/images/dice3.png"); 
   if (diceNumber === 4) return require("../assets/images/dice4.png"); 
   if (diceNumber === 5) return require("../assets/images/dice5.png"); 
   return require("../assets/images/dice6.png");
}

return (
   <View style={styles.diceBg}>
      <Image source={getDiceImage()} style={styles.diceImage} />

      <Text style={styles.numberText}>Number: {diceNumber} </Text>

      <TouchableOpacity style={styles.button} onPress={rollDice}>
         <Text style={styles.buttonText}>ROLL</Text>
      </TouchableOpacity>

      <Text style={styles.footer}> © 2026 DiceApp </Text>
   </View>
   );
}


const styles = StyleSheet.create({
   diceBg: {
      flex: 1,
      backgroundColor: "#30c5eb",
      justifyContent: "center",
      alignItems: "center",
   },

   diceImage: {
      width: 100,
      height: 100,
      marginBottom: 15,
   },

   numberText: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 20,
   },

   button: {
      backgroundColor: "#FFD700",
      paddingVertical: 12,
      paddingHorizontal: 30,
      borderRadius: 8,
   },

   buttonText: {
      fontSize: 16,
      fontWeight: "bold",
   },

   footer: {
      marginTop:30,
      fontSize:12,
      color: "#333",
   },
});

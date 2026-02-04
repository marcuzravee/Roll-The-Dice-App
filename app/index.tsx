import React from "react";
import {View, Image, Text, StyleSheet, Button} from "react-native";
import {Link} from 'expo-router';

export default function Index() {
  return (
    <View style = {styles.container}>

    <Image source={require('../assets/images/dice.png')}
      style={styles.diceImage}
    />

    <Text style={styles.title}>Roll It!</Text>
    
    <Text style={styles.subtitle}>
      A Virtual Dice Roller
      </Text>

        <Link href="/rollthedicepage" style={styles.navButton}
        > START</Link>

        <Text style={styles.footer}>
          © 2026 Marcuz Rave Gamier
        </Text>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center", 
    backgroundColor: "#30c5eb",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  footer: {
    marginTop: 40,
    fontSize: 12,
    color: "gray",
  },
  navButton: {
    fontSize: 19,
    fontWeight: 'bold',
    width: 100, 
    height: 60, 
    color: "#623004",
    backgroundColor: "#da9008", 
    borderRadius: 10,
    alignItems: "center",
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  diceImage: {
      width: 80,
      height: 80,
      resizeMode:"contain",
    }
})


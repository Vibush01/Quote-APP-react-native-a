import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faVolumeUp, faCopy } from "@fortawesome/free-solid-svg-icons"; // Import solid icons
import { faTwitter } from "@fortawesome/free-brands-svg-icons";
import { useEffect, useState } from "react";
import * as Speech from 'expo-speech';


export default function App() {
  const [quote, setQuote] = useState("Loading...");
  const [author, setAuthor] = useState("Loading...");
  const [isLoading, setIsLoading] = useState(false);
  const randomQuote = async () => {
    setIsLoading(true);
    let url = "https://dummyjson.com/quotes/random";
    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        // console.log(result);
        setQuote(result.quote);
        setAuthor(result.author);
        setIsLoading(false);
      });
  };
  useEffect(() => {
    randomQuote();
  }, []);
  const speakNow = () => {
    console.log("Speech function triggered!"); // Check if function runs
  
    Speech.speak(quote + 'by' + author, {
      language: "en-GB",
      pitch: 1.0,
      rate: 0.8,
      onStart: () => console.log("Speech started"),
      onDone: () => console.log("Speech finished"),
      onError: (error) => console.error("Speech error:", error),
    });
  };
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View
        style={{
          width: "90%",
          backgroundColor: "white",
          borderRadius: 20,
          padding: 20,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            fontSize: 26,
            fontWeight: "bold",
            color: "#333",
            marginBottom: 20,
          }}
        >
          Quote of the day
        </Text>
        <Text
          style={{
            fontSize: 20,
            color: "#000",
            lineHeight: 26,
            letterSpacing: 1.1,
            fontWeight: "500",
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          {quote}
        </Text>
        <Text
          style={{
            textAlign: "right",
            fontWeight: "500",
            fontStyle: "italic",
            fontSize: 16,
            color: "black",
          }}
        >
          {/* -- Author name */}
          -- {author}
        </Text>
        <TouchableOpacity
          onPress={randomQuote}
          style={{
            backgroundColor:isLoading ? 'rgba(83,114,240,0.7)': "#5372f0",
            padding: 20,
            borderRadius: 30,
            marginVertical: 20,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 18,
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            {isLoading ? "Loading..." : "New Quote"}
          </Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-evenly" }}>
          <TouchableOpacity
            onPress={speakNow}
            style={{
              borderWidth: 2,
              borderRadius: 50,
              borderColor: "#5372f0",
              padding: 15,
            }}
          >
            <FontAwesomeIcon icon={faVolumeUp} size={22} color="#5372f0" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {}}
            style={{
              borderWidth: 2,
              borderRadius: 50,
              borderColor: "#5372f0",
              padding: 15,
            }}
          >
            <FontAwesomeIcon icon={faCopy} size={22} color="#5372f0" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {}}
            style={{
              borderWidth: 2,
              borderRadius: 50,
              borderColor: "#5372f0",
              padding: 15,
            }}
          >
            <FontAwesomeIcon icon={faTwitter} size={22} color="#5372f0" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#5372f0",
  },
});

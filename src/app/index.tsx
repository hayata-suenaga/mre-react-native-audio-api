import { useCallback } from "react";
import { Button, View } from "react-native";
import { AudioContext } from "react-native-audio-api";

export default function Screen() {
  const playAudio = usePlayAudio();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button title="Play Audio" onPress={playAudio} />
    </View>
  );
}

function usePlayAudio() {
  const playAudio = useCallback(async () => {
    const audioContext = new AudioContext();
    const audioBuffer = await audioContext.decodeAudioData(
      require("./audio.mp3"),
    );
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    source.start(audioContext.currentTime);
  }, []);

  return playAudio;
}

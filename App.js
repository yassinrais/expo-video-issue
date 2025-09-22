import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {

  const player = useVideoPlayer('https://campus-r2.aydee.app/stories/01/01/index.m3u8', (p) => {
    p.loop = false;
    p.timeUpdateEventInterval = 0.5;
  });

  return (
    <View style={styles.container}>
      <VideoView player={player} style={{ flex: 1, width: 300, height: 300 }} />
      <Button onPress={() => player.currentTime = 50} title="GO FORWARD" />
      <Button onPress={() => player.currentTime = 20} title="GO BACK" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 50
  },
});

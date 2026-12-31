import React, { useEffect, useRef, useState } from 'react';
import { Image, Pressable, StatusBar, StyleSheet } from 'react-native';

import angryFace from '../../assets/faces/angry.webp';
import cuteFace from '../../assets/faces/cute.webp';
import defaultFace from '../../assets/faces/default.webp';
import dizzyFace from '../../assets/faces/dizzy.webp';
import happyFace from '../../assets/faces/happy.webp';
import sleepyFace from '../../assets/faces/sleepy.webp';
import winkFace from '../../assets/faces/wink.webp';

const faceFiles = {
  angry: angryFace,
  cute: cuteFace,
  default: defaultFace,
  dizzy: dizzyFace,
  happy: happyFace,
  sleepy: sleepyFace,
  wink: winkFace,
};

type FaceName = keyof typeof faceFiles;

const tapFaces: FaceName[] = ['happy', 'cute', 'wink', 'dizzy', 'sleepy', 'default'];

const FaceScreen = (): JSX.Element => {
  const [faceName, setFaceName] = useState<FaceName>('default');
  const tapCount = useRef(0);
  const lastInteraction = useRef(Date.now());
  const longPressFired = useRef(false);

  // A small wink now and then makes the still face feel a little more alive.
  useEffect(() => {
    let blinkTimeout: ReturnType<typeof setTimeout> | undefined;

    const idleTimer = setInterval(() => {
      if (Date.now() - lastInteraction.current < 6500) {
        return;
      }

      setFaceName('wink');
      blinkTimeout = setTimeout(() => {
        if (Date.now() - lastInteraction.current >= 6800) {
          setFaceName('default');
        }
      }, 350);
    }, 8000);

    return () => {
      clearInterval(idleTimer);
      if (blinkTimeout !== undefined) {
        clearTimeout(blinkTimeout);
      }
    };
  }, []);

  const handleTap = () => {
    if (longPressFired.current) {
      longPressFired.current = false;
      return;
    }

    lastInteraction.current = Date.now();
    const nextFace = tapFaces[tapCount.current % tapFaces.length];
    tapCount.current += 1;
    setFaceName(nextFace);
  };

  const handleLongPress = () => {
    longPressFired.current = true;
    lastInteraction.current = Date.now();
    setFaceName('cute');
  };

  return (
    <Pressable
      testID="face-root"
      style={styles.container}
      onPress={handleTap}
      onLongPress={handleLongPress}
      delayLongPress={450}
      accessibilityRole="button"
      accessibilityLabel="BellaBot face. Tap to change expression or press and hold to pet."
    >
      <StatusBar hidden />
      <Image
        source={faceFiles[faceName]}
        style={styles.image}
        resizeMode="contain"
        testID="face-image"
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});

export default FaceScreen;

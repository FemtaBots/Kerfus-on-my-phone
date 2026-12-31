import React, { useEffect, useRef, useState } from 'react';
import { Image, ImageSourcePropType, Pressable, StatusBar, StyleSheet } from 'react-native';

import angryFace from '../../assets/faces/angry.webp';
import cuteFace from '../../assets/faces/cute.webp';
import defaultFace from '../../assets/faces/default.webp';
import dizzyFace from '../../assets/faces/dizzy.webp';
import happyFace from '../../assets/faces/happy.webp';
import sleepyFace from '../../assets/faces/sleepy.webp';
import winkFace from '../../assets/faces/wink.webp';
import {
  CUTE_FACE,
  DEFAULT_FACE,
  FaceName,
  IDLE_CHECK_MS,
  LONG_PRESS_MS,
  WINK_DURATION_MS,
  WINK_FACE,
  nextTapFace,
  shouldIdleWink,
} from '../faceLogic';

const faceFiles: Record<FaceName, ImageSourcePropType> = {
  angry: angryFace,
  cute: cuteFace,
  default: defaultFace,
  dizzy: dizzyFace,
  happy: happyFace,
  sleepy: sleepyFace,
  wink: winkFace,
};

const FaceScreen = (): JSX.Element => {
  const [faceName, setFaceName] = useState<FaceName>(DEFAULT_FACE);
  const faceNameRef = useRef<FaceName>(DEFAULT_FACE);
  const lastInteraction = useRef(Date.now());
  const lastWink = useRef(0);
  const longPressFired = useRef(false);
  const winkTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showFace = (next: FaceName) => {
    faceNameRef.current = next;
    setFaceName(next);
  };

  useEffect(() => {
    const idleTimer = setInterval(() => {
      const now = Date.now();
      if (!shouldIdleWink(now, lastInteraction.current, lastWink.current, faceNameRef.current)) {
        return;
      }

      lastWink.current = now;
      showFace(WINK_FACE);
      if (winkTimeout.current !== undefined) {
        clearTimeout(winkTimeout.current);
      }
      winkTimeout.current = setTimeout(() => {
        if (Date.now() - lastInteraction.current >= IDLE_CHECK_MS) {
          showFace(DEFAULT_FACE);
        }
      }, WINK_DURATION_MS);
    }, IDLE_CHECK_MS);

    return () => {
      clearInterval(idleTimer);
      if (winkTimeout.current !== undefined) {
        clearTimeout(winkTimeout.current);
      }
    };
  }, []);

  const handleTap = () => {
    if (longPressFired.current) {
      longPressFired.current = false;
      return;
    }

    lastInteraction.current = Date.now();
    showFace(nextTapFace(faceNameRef.current));
  };

  const handleLongPress = () => {
    longPressFired.current = true;
    lastInteraction.current = Date.now();
    showFace(CUTE_FACE);
  };

  return (
    <Pressable
      testID="face-root"
      style={styles.container}
      onPress={handleTap}
      onLongPress={handleLongPress}
      delayLongPress={LONG_PRESS_MS}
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

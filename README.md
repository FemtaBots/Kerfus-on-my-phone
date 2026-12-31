# Kerfus on My Phone

An offline, fan-made BellaBot face companion for Android. It uses the face images already included in the BellaBotApp source and opens directly to the face.

## Interact with the face

- **Tap** the screen to cycle through every face image: default, happy, cute, wink, dizzy, sleepy, and angry.
- **Press and hold** for 450 ms to pet Kerfuś and show the cute expression.
- Leave the app alone and Kerfuś will occasionally wink, then return to the default face.

The idle wink uses `wink.webp` because that file is the one-eye wink. The pet action uses `cute.webp` because that file is the wide-eyed open-mouth expression. The resting face is `default.webp`.

The phone build is face-only. It does not need a BellaBot nearby, does not connect to a robot, and does not include the original CAN bus control module or service binaries. It runs offline.

## Android support

The Android project has a minimum SDK level of 23. Android 8.1 (API 27), used by the Huawei ALE-L21 with LineageOS 15.1, is above that minimum.

## Get the APK

A GitHub Actions workflow builds a release APK on every push to `master`, and can also be started manually:

1. Open the **Actions** tab.
2. Select **Build Kerfuś APK**.
3. Open a successful run and download the `kerfus-phone-apk` artifact.
4. Extract the ZIP and install `app-release.apk` on the phone.

Use the APK produced by this workflow for the face-only phone app. The older APKs in `BellaBotApp/apks` belong to the original BellaBot project and are not this phone edition.

## Build locally

From the repository root:

```bash
cd BellaBotApp
npm ci
npx tsc --noEmit
node scripts/test-face-logic.mjs
cd android
./gradlew assembleRelease
```

The APK is written to `BellaBotApp/android/app/build/outputs/apk/release/app-release.apk`.

## Project background

The repository retains the upstream BellaBot research, manuals, and source files. This phone edition reuses the existing face assets and the Expo / React Native Android project as its build base. It is an unofficial fan project and is not affiliated with Carrefour or Pudu Robotics.

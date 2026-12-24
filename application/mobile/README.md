# Kizuki mobile

Kizuki (気づき) uses React Native 0.88.1 and the React Native Community CLI.
Run these commands from the repository root. The native projects use the
shared npm workspace dependencies.

## First setup

Use Node 22.13+ on the 22.x line or Node 24.3+ on the 24.x line, with npm 10 or newer.

```sh
npm ci
```

For iOS, install Xcode with an iOS simulator and CocoaPods on macOS. Run
`npm run mobile:pods` after the first install and when native dependencies
change. Open `application/mobile/ios/Kizuki.xcworkspace` for development in Xcode.

For Android, use Android Studio with JDK 21, set `ANDROID_HOME` to your SDK
directory, and add its `platform-tools` directory to `PATH`. The project uses
Android SDK Platform 37, Build Tools 37.0.0 and NDK 27.1.12297006. Start
an emulator or connect a device with USB debugging enabled.

## Run

Start Metro in one terminal and keep it running.

```sh
npm run mobile
```

In a second terminal, choose the platform to build, install and open.

```sh
npm run mobile:ios
# or
npm run mobile:android
```

Metro serves JavaScript on port 8081. The native app runs on the simulator
or device. If `npm run dev` is already running at the repository root, it
already includes Metro.

To build only for the connected Android device or running emulator and save
disk space, use `npm run mobile:android -- --active-arch-only`.

## Verify

- `npm run check` checks TypeScript.
- `npm run build --workspace=@kizuki/mobile` writes both production JavaScript
  bundles to `application/mobile/build/`. Xcode and Gradle handle native packaging.
- To build a debug APK without a device, run `./gradlew :app:assembleDebug`
  from `application/mobile/android/`. The APK is in `app/build/outputs/apk/debug/`.

The app ID on both platforms is `com.kizuki.diary`. Both projects package
the fonts in `assets/fonts/` and the licenses in `assets/licenses/` directly.
Rebuild the native app after changing these files.

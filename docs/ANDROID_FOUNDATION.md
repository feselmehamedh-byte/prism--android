# Prism Android foundation

This branch adds the first Android application shell without changing the existing
Windows, macOS, or Linux desktop entry point.

## What this phase includes

- A Tauri mobile library entry point in `app/src-tauri/src/lib.rs`.
- Android-specific Tauri build configuration.
- A small phone-sized status screen that calls a native Rust command.
- A separate Vite configuration so the desktop React application is not altered.
- A CI workflow that initializes the Android project and attempts an arm64 APK build.

## What this phase does not include

This is **not yet a working download manager**. The Android shell does not currently
connect to Prism's download engine, show real downloads, or implement background
transfers. Those require a separate compatibility and UI integration phase. Video,
torrent, browser integration, and desktop-only tray/window features are also out of
scope here.

## Windows development setup

Install Android Studio and its Android SDK, Platform-Tools, Build-Tools, and NDK.
Install a JDK supported by the installed Android Gradle Plugin (the CI workflow uses
JDK 17), and make sure the Android SDK and Java environment variables are available
in PowerShell.

From the repository root:

```powershell
cd app
npm ci
npm run tauri -- android init
npm run tauri -- android build -- --apk --target aarch64
```

The generated Android project is stored under `app/src-tauri/gen/android`.
The arm64 APK is intended for most modern Android phones. Install and test it on
the physical device after a successful build.

## Next engineering phase

1. Check which shared Rust crates and native dependencies can compile for Android.
2. Add Android-safe storage and download-directory handling.
3. Expose the basic HTTP/HTTPS download lifecycle to the mobile UI.
4. Implement Android storage access and background transfer behavior.
5. Test on a physical Android phone before adding video or torrent support.

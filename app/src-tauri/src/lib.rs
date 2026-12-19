//! Android entry point for the Prism foundation build.
//!
//! The desktop application remains in main.rs. This library target is what Tauri's
//! generated Android project loads. The Android foundation intentionally exposes
//! only a health/status command; download-engine integration is a later phase.

#[tauri::command]
fn android_foundation_status() -> &'static str {
    "Prism Android foundation is running. Download features are not enabled in this build yet."
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![android_foundation_status])
        .run(tauri::generate_context!())
        .expect("error while running Prism Android foundation");
}

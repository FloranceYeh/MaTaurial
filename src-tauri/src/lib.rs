use serde::Serialize;

/// 应用与运行时信息。
///
/// 用 `serde(rename_all = "camelCase")` 直接对应前端 `AppInfo` 类型，
/// 避免两端各自做字段名转换。
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AppInfo {
    name: String,
    version: String,
    tauri_version: String,
    os: String,
    arch: String,
}

/// 接收一个名字与界面语言并返回问候语，用于演示参数传递与返回值。
#[tauri::command]
fn greet(name: &str, language: Option<String>) -> String {
    match language.as_deref() {
        Some("zh") => format!("你好，{name}！这条消息来自 Rust 端。"),
        _ => format!("Hello, {name}! This message came from Rust."),
    }
}

/// 返回应用名、版本以及宿主运行时信息。
#[tauri::command]
fn app_info(app: tauri::AppHandle) -> AppInfo {
    let package = app.package_info();
    AppInfo {
        name: package.name.clone(),
        version: package.version.to_string(),
        tauri_version: tauri::VERSION.to_string(),
        os: std::env::consts::OS.to_string(),
        arch: std::env::consts::ARCH.to_string(),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, app_info])
        .run(tauri::generate_context!())
        .expect("运行 Tauri 应用失败");
}

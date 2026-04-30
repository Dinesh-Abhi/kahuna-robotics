#include "esp_camera.h"
#include <WiFi.h>
#include <WiFiClient.h>

// ── Pin definitions (AI Thinker ESP32-CAM) ──────────────────────────────────
#define PWDN_GPIO_NUM   32
#define RESET_GPIO_NUM  -1
#define XCLK_GPIO_NUM    0
#define SIOD_GPIO_NUM   26
#define SIOC_GPIO_NUM   27
#define Y9_GPIO_NUM     35
#define Y8_GPIO_NUM     34
#define Y7_GPIO_NUM     39
#define Y6_GPIO_NUM     36
#define Y5_GPIO_NUM     21
#define Y4_GPIO_NUM     19
#define Y3_GPIO_NUM     18
#define Y2_GPIO_NUM      5
#define VSYNC_GPIO_NUM  25
#define HREF_GPIO_NUM   23
#define PCLK_GPIO_NUM   22

// ── WiFi credentials ─────────────────────────────────────────────────────────
const char* WIFI_SSID = "kahuna1";
const char* WIFI_PASS = "Kahuna123$";

// ── Upload server settings ───────────────────────────────────────────────────
const char* SERVER_HOST = "192.168.0.5";
const int   SERVER_PORT = 5000;
const char* SERVER_PATH = "/ask";

// ────────────────────────────────────────────────────────────────────────────
// Initialize the camera with sensible defaults.
// Automatically uses PSRAM if available for better quality.
// ────────────────────────────────────────────────────────────────────────────
bool initCamera() {
  camera_config_t cfg;

  // Clock & data pins
  cfg.ledc_channel = LEDC_CHANNEL_0;
  cfg.ledc_timer   = LEDC_TIMER_0;
  cfg.pin_xclk     = XCLK_GPIO_NUM;
  cfg.pin_pclk     = PCLK_GPIO_NUM;
  cfg.pin_vsync    = VSYNC_GPIO_NUM;
  cfg.pin_href     = HREF_GPIO_NUM;
  cfg.pin_sccb_sda = SIOD_GPIO_NUM;
  cfg.pin_sccb_scl = SIOC_GPIO_NUM;
  cfg.pin_pwdn     = PWDN_GPIO_NUM;
  cfg.pin_reset    = RESET_GPIO_NUM;
  cfg.pin_d0       = Y2_GPIO_NUM;
  cfg.pin_d1       = Y3_GPIO_NUM;
  cfg.pin_d2       = Y4_GPIO_NUM;
  cfg.pin_d3       = Y5_GPIO_NUM;
  cfg.pin_d4       = Y6_GPIO_NUM;
  cfg.pin_d5       = Y7_GPIO_NUM;
  cfg.pin_d6       = Y8_GPIO_NUM;
  cfg.pin_d7       = Y9_GPIO_NUM;

  // Image settings
  cfg.xclk_freq_hz = 20000000;
  cfg.pixel_format = PIXFORMAT_JPEG;
  cfg.frame_size   = FRAMESIZE_QVGA;

  if (psramFound()) {
    cfg.jpeg_quality = 10;
    cfg.fb_count     = 2;
    cfg.fb_location  = CAMERA_FB_IN_PSRAM;
    cfg.grab_mode    = CAMERA_GRAB_LATEST;
  } else {
    cfg.jpeg_quality = 12;
    cfg.fb_count     = 1;
    cfg.fb_location  = CAMERA_FB_IN_DRAM;
    cfg.grab_mode    = CAMERA_GRAB_WHEN_EMPTY;
  }

  if (esp_camera_init(&cfg) != ESP_OK) {
    Serial.println("Camera init failed!");
    return false;
  }

  // Optional tweaks for OV3660 sensor
  sensor_t* s = esp_camera_sensor_get();
  if (s->id.PID == OV3660_PID) {
    s->set_vflip(s, 1);
    s->set_brightness(s, 1);
    s->set_saturation(s, -2);
  }

  Serial.println("Camera ready.");
  return true;
}

// ────────────────────────────────────────────────────────────────────────────
// Connect to WiFi and block until connected.
// ────────────────────────────────────────────────────────────────────────────
void connectWiFi() {
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  WiFi.setSleep(false);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected!");
}

// ────────────────────────────────────────────────────────────────────────────
// POST a JPEG buffer to the server as multipart/form-data.
// Returns true if the server responds with "200 OK".
// ────────────────────────────────────────────────────────────────────────────
bool postImage(const uint8_t* jpg, size_t len) {
  WiFiClient client;
  if (!client.connect(SERVER_HOST, SERVER_PORT)) {
    Serial.println("Could not reach server.");
    return false;
  }
  Serial.println("Sending Image...");
  const String boundary = "----esp32camBoundary";

  // Hardcoded prompt
  const String promptText = "Identify the contents of the image.";

  // Prompt part
  const String promptPart =
    "--" + boundary + "\r\n"
    "Content-Disposition: form-data; name=\"prompt\"\r\n\r\n" +
    promptText + "\r\n";

  // Image part
  const String imageHeader =
    "--" + boundary + "\r\n"
    "Content-Disposition: form-data; name=\"image\"; filename=\"frame.jpg\"\r\n"
    "Content-Type: image/jpeg\r\n\r\n";

  const String imageFooter = "\r\n";

  // Closing boundary
  const String endBoundary = "--" + boundary + "--\r\n";

  const size_t bodyLength =
    promptPart.length() +
    imageHeader.length() +
    len +
    imageFooter.length() +
    endBoundary.length();

  // HTTP request headers
  client.print("POST " + String(SERVER_PATH) + " HTTP/1.1\r\n");
  client.print("Host: " + String(SERVER_HOST) + "\r\n");
  client.print("Connection: close\r\n");
  client.print("Content-Type: multipart/form-data; boundary=" + boundary + "\r\n");
  client.print("Content-Length: " + String(bodyLength) + "\r\n\r\n");

  // Body
  client.print(promptPart);       // send prompt first
  client.print(imageHeader);
  client.write(jpg, len);         // send image bytes
  client.print(imageFooter);
  client.print(endBoundary);

  // Wait for response
  String response;
  unsigned long timeout = millis();
  while (millis() - timeout < 100000) {
    while (client.available()) {
      response += (char)client.read();
      timeout = millis();
    }
    if (!client.connected()) break;
    delay(5);
  }
  client.stop();

  int bodyStart = response.indexOf("\r\n\r\n");

  String body = "";
  if (bodyStart != -1) {
    body = response.substring(bodyStart + 4);
  }

  Serial.println("Server response:\n" + body);
  return response.indexOf("200 OK") >= 0;
}

// ────────────────────────────────────────────────────────────────────────────
// Capture one frame and upload it to the server.
// ────────────────────────────────────────────────────────────────────────────
bool captureAndSend() {
  camera_fb_t* fb = esp_camera_fb_get();
  if (!fb) {
    Serial.println("Capture failed.");
    return false;
  }

  bool ok = postImage(fb->buf, fb->len);
  esp_camera_fb_return(fb);
  return ok;
}

// ────────────────────────────────────────────────────────────────────────────
void setup() {
  Serial.begin(115200);
  if (!initCamera()) return;
  connectWiFi();
  Serial.println("Type 'c' + Enter to capture and upload an image.");
}

// ────────────────────────────────────────────────────────────────────────────
void loop() {
  if (!Serial.available()) return;

  char input = Serial.read();
  if (input == '\n' || input == '\r') return;   // ignore line endings

  if (input == 'c' || input == 'C' ) {
    Serial.println("Capturing...");
    Serial.println(captureAndSend() ? "Upload successful." : "Upload failed.");
  } else {
    Serial.println("Unknown command. Type 'c' to capture.");
  }
}

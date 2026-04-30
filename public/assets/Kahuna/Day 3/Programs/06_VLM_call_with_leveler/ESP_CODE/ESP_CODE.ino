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

// ── UART2 to Nano (RX=15, TX=14) ─────────────────────────────────────────────
HardwareSerial NanoLink(2);

// ────────────────────────────────────────────────────────────────────────────
bool initCamera() {
  camera_config_t cfg;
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
void connectWiFi() {
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  WiFi.setSleep(false);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected! IP: " + WiFi.localIP().toString());
}

// ────────────────────────────────────────────────────────────────────────────
// POST image, return the HTTP response BODY only (text after blank line).
// ────────────────────────────────────────────────────────────────────────────
String postImageGetBody(const uint8_t* jpg, size_t len) {
  WiFiClient client;
  if (!client.connect(SERVER_HOST, SERVER_PORT)) {
    Serial.println("Could not reach server.");
    return "";
  }

  const String boundary  = "----esp32camBoundary";
  const String promptText = "Identify the contents of the image.";

  const String promptPart =
    "--" + boundary + "\r\n"
    "Content-Disposition: form-data; name=\"prompt\"\r\n\r\n" +
    promptText + "\r\n";

  const String imageHeader =
    "--" + boundary + "\r\n"
    "Content-Disposition: form-data; name=\"image\"; filename=\"frame.jpg\"\r\n"
    "Content-Type: image/jpeg\r\n\r\n";

  const String imageFooter  = "\r\n";
  const String endBoundary  = "--" + boundary + "--\r\n";

  const size_t bodyLength =
    promptPart.length() +
    imageHeader.length() +
    len +
    imageFooter.length() +
    endBoundary.length();

  client.print("POST " + String(SERVER_PATH) + " HTTP/1.1\r\n");
  client.print("Host: " + String(SERVER_HOST) + "\r\n");
  client.print("Connection: close\r\n");
  client.print("Content-Type: multipart/form-data; boundary=" + boundary + "\r\n");
  client.print("Content-Length: " + String(bodyLength) + "\r\n\r\n");
  client.print(promptPart);
  client.print(imageHeader);
  client.write(jpg, len);
  client.print(imageFooter);
  client.print(endBoundary);

  Serial.println("Image sent. Awaiting response...");
  // Read full response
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

  Serial.println("Full response:\n" + response);

  // ── Extract body: everything after the first blank line (\r\n\r\n) ─────────
  int bodyStart = response.indexOf("\r\n\r\n");
  if (bodyStart == -1) return response; // no headers found, return as-is
  return response.substring(bodyStart + 4);
}

// ────────────────────────────────────────────────────────────────────────────
void captureAndRespond() {
  camera_fb_t* fb = esp_camera_fb_get();
  if (!fb) {
    NanoLink.println("ERROR: Capture failed.");
    return;
  }

  NanoLink.println("Captured. Sending to VLM...");
  String body = postImageGetBody(fb->buf, fb->len);
  esp_camera_fb_return(fb);

  if (body.length() == 0) {
    NanoLink.println("ERROR: No response from server.");
  } else {
    // Send body back to Nano, terminated with a newline
    NanoLink.println("VLM: " + body);
  }
}

// ────────────────────────────────────────────────────────────────────────────
void setup() {
  Serial.begin(9600);
  NanoLink.begin(9600, SERIAL_8N1, 15, 14); // RX=15, TX=14
  if (!initCamera()) return;
  connectWiFi();
  NanoLink.println("ESP_READY");
  Serial.println("ESP ready. Waiting for 'c' from Nano.");
}

// ────────────────────────────────────────────────────────────────────────────
void loop() {
  while (NanoLink.available()) {
    char input = NanoLink.read();
    if (input == 'c' || input == 'C') {
      Serial.println("Got capture command from Nano.");
      NanoLink.println("Capturing...");
      captureAndRespond();
    }
    // ignore \r \n and other chars
  }
}
#include "esp_camera.h"
#include <WiFi.h>
#include <WiFiClient.h>

// ===========================
// Board config (AI Thinker ESP32-CAM)
// ===========================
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

#define LED_GPIO_NUM     4

// ===========================
// WiFi credentials
// ===========================
const char *ssid     = "kahuna1";
const char *password = "Kahuna123$";

// ===========================
// Image Server config
// ===========================
static const char *SERVER_HOST = "192.168.0.5";
static const int   SERVER_PORT = 5005;
static const char *SERVER_PATH = "/upload";

// ===========================
// Forward declarations
// ===========================
static bool postJpegToServer(const uint8_t *jpg, size_t jpgLen);
bool captureAndSend();

// ===================================================
// setup()
// ===================================================
void setup() {
  Serial.begin(115200);

  // ---------- Camera config ----------
  camera_config_t config;
  config.ledc_channel  = LEDC_CHANNEL_0;
  config.ledc_timer    = LEDC_TIMER_0;
  config.pin_d0        = Y2_GPIO_NUM;
  config.pin_d1        = Y3_GPIO_NUM;
  config.pin_d2        = Y4_GPIO_NUM;
  config.pin_d3        = Y5_GPIO_NUM;
  config.pin_d4        = Y6_GPIO_NUM;
  config.pin_d5        = Y7_GPIO_NUM;
  config.pin_d6        = Y8_GPIO_NUM;
  config.pin_d7        = Y9_GPIO_NUM;
  config.pin_xclk      = XCLK_GPIO_NUM;
  config.pin_pclk      = PCLK_GPIO_NUM;
  config.pin_vsync     = VSYNC_GPIO_NUM;
  config.pin_href      = HREF_GPIO_NUM;
  config.pin_sccb_sda  = SIOD_GPIO_NUM;
  config.pin_sccb_scl  = SIOC_GPIO_NUM;
  config.pin_pwdn      = PWDN_GPIO_NUM;
  config.pin_reset     = RESET_GPIO_NUM;
  config.xclk_freq_hz  = 20000000;
  config.frame_size    = FRAMESIZE_QVGA;
  config.pixel_format  = PIXFORMAT_JPEG;
  config.grab_mode     = CAMERA_GRAB_WHEN_EMPTY;
  config.fb_location   = CAMERA_FB_IN_PSRAM;
  config.jpeg_quality  = 12;
  config.fb_count      = 1;

  if (psramFound()) {
    config.jpeg_quality = 10;
    config.fb_count     = 2;
    config.grab_mode    = CAMERA_GRAB_LATEST;
  } else {
    config.frame_size  = FRAMESIZE_SVGA;
    config.fb_location = CAMERA_FB_IN_DRAM;
  }
  config.frame_size = FRAMESIZE_QVGA;

  esp_err_t err = esp_camera_init(&config);
  if (err != ESP_OK) {
    Serial.printf("Camera init failed: 0x%x\n", err);
    return;
  }

  sensor_t *s = esp_camera_sensor_get();
  if (s->id.PID == OV3660_PID) {
    s->set_vflip(s, 1);
    s->set_brightness(s, 1);
    s->set_saturation(s, -2);
  }
  s->set_framesize(s, FRAMESIZE_QVGA);

  // ---------- WiFi ----------
  WiFi.begin(ssid, password);
  WiFi.setSleep(false);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected: " + WiFi.localIP().toString());
  Serial.println("Type 'c' and press Enter to capture and send an image.");
}

// ===================================================
// loop() — listen for 'c' from Serial Monitor
// ===================================================
void loop() {
  if (Serial.available()) {
    char c = Serial.read();
    if (c == '\n' || c == '\r') return;

    Serial.print("Input: ");
    Serial.println(c);

    if (c == 'c' || c == 'C') {
      Serial.println("Capturing image...");
      bool ok = captureAndSend();
      Serial.println(ok ? "Image sent successfully." : "Failed to send image.");
    } else {
      Serial.println("Unknown command. Type 'c' to capture.");
    }
  }
}

// ===================================================
// Capture a frame and POST to server.
// ===================================================
bool captureAndSend() {
  camera_fb_t *fb = esp_camera_fb_get();
  if (!fb) {
    Serial.println("Camera capture failed.");
    return false;
  }

  bool ok = postJpegToServer(fb->buf, fb->len);
  esp_camera_fb_return(fb);
  return ok;
}

// ===================================================
// HTTP POST a JPEG to the server (multipart/form-data).
// Returns true on success.
// ===================================================
static bool postJpegToServer(const uint8_t *jpg, size_t jpgLen) {
  WiFiClient client;
  if (!client.connect(SERVER_HOST, SERVER_PORT)) {
    Serial.printf("Server connect failed: %s:%d\n", SERVER_HOST, SERVER_PORT);
    return false;
  }

  const String boundary = "----esp32camBoundary";

  String imageHeader =
    "--" + boundary + "\r\n"
    "Content-Disposition: form-data; name=\"image\"; filename=\"frame.jpg\"\r\n"
    "Content-Type: image/jpeg\r\n"
    "\r\n";

  String closingBoundary = "\r\n--" + boundary + "--\r\n";

  size_t contentLength = imageHeader.length() + jpgLen + closingBoundary.length();

  // Send HTTP request
  client.print(String("POST ") + SERVER_PATH + " HTTP/1.1\r\n");
  client.print(String("Host: ") + SERVER_HOST + "\r\n");
  client.print("Connection: close\r\n");
  client.print("Accept: */*\r\n");
  client.print(String("Content-Type: multipart/form-data; boundary=") + boundary + "\r\n");
  client.print(String("Content-Length: ") + contentLength + "\r\n");
  client.print("\r\n");

  // Send body
  client.print(imageHeader);
  client.write(jpg, jpgLen);
  client.print(closingBoundary);

  // Read response (10 s timeout)
  String resp;
  unsigned long start = millis();
  while (millis() - start < 10000) {
    while (client.available()) {
      resp += char(client.read());
      start = millis();
    }
    if (!client.connected()) break;
    delay(5);
  }
  client.stop();

  int bodyStart = resp.indexOf("\r\n\r\n");
  if (bodyStart >= 0) {
    String body = resp.substring(bodyStart + 4);
    body.trim();
    Serial.print("Access your image here: ");
    Serial.println(body);  // Prints only the URL
  }

  return resp.indexOf("200 OK") >= 0;
}

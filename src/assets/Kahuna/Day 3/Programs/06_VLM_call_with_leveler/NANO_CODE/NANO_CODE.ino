#include <SoftwareSerial.h>

SoftwareSerial espLink(2, 3); // RX=2, TX=3

void setup() {
  Serial.begin(9600);
  espLink.begin(9600);
  Serial.println("NANO_READY");
  Serial.println("Type 'c' + Enter to capture an image via ESP.");
}

void loop() {
  // ── Relay VLM response from ESP → PC Serial Monitor ──────────────────────
  while (espLink.available()) {
    char c = espLink.read();
    Serial.write(c);
  }

  // ── Forward Serial Monitor input → ESP ────────────────────────────────────
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\r' || c == '\n') continue; // strip line endings
    if (c == 'c' || c == 'C') {
      Serial.println("Sending capture command to ESP...");
      espLink.write('c'); // send only the command char
    } else {
      Serial.println("Unknown command. Type 'c' to capture.");
    }
  }
}
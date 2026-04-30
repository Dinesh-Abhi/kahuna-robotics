#include <SoftwareSerial.h>

SoftwareSerial espLink(2, 3); // RX, TX

void setup() {
  Serial.begin(9600);
  espLink.begin(9600);
  Serial.println("NANO_READY");
}

void loop() {
  // From ESP → PC Serial Monitor
  while (espLink.available()) {
    char c = espLink.read();
    Serial.write(c);   // direct pass-through
  }

  // From PC Serial Monitor → ESP
  while (Serial.available()) {
    char c = Serial.read();
    espLink.write(c);  // forward exactly what user typed
  }
}
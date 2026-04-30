HardwareSerial NanoLink(2); // UART2

void setup() {
  Serial.begin(9600);
  NanoLink.begin(9600, SERIAL_8N1, 15, 14); // RX=15, TX=14
  Serial.println("ESP_READY");
}

void loop() {
  // From Nano → PC Serial Monitor
  while (NanoLink.available()) {
    char c = NanoLink.read();
    Serial.write(c);   // pass-through
  }

  // From PC Serial Monitor → Nano
  while (Serial.available()) {
    char c = Serial.read();
    NanoLink.write(c); // forward input
  }
}
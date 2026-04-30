#include <Servo.h>
#include <SoftwareSerial.h>
#include <Otto.h>

Servo myServo;
SoftwareSerial BT(11, 12); // Bluetooth pins

Otto Otto; // Otto object for buzzer

char incomingCommand;

// Buzzer pin
#define BUZZER_PIN 13

void setup() {
  myServo.attach(9);       
  Serial.begin(9600);      
  BT.begin(9600);          

  // Initialize Otto (only buzzer used)
  Otto.init(0, 0, 0, 0, true, BUZZER_PIN);

  myServo.write(90); // Start position
}

void loop() {
  if (BT.available() > 0) {
    incomingCommand = BT.read();

    // Convert to uppercase (makes life easier)
    incomingCommand = toupper(incomingCommand);

    if (incomingCommand == 'M') {
      waveServo();
    } 
    else if (incomingCommand == 'B') {
      playBuzzer();
    }
  }
}

// Servo wave function
void waveServo() {
  myServo.write(45);
  delay(300);
  myServo.write(135);
  delay(300);
  myServo.write(90);
}

// Buzzer function using Otto
void playBuzzer() {
  Otto.sing(S_connection); // Simple tone from Otto library
}
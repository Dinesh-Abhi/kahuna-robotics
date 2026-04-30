#include <Servo.h>

Servo radarServo; 

// Pin connections
const int trigPin = 8;
const int echoPin = 9;
const int servoPin = 6;
const int buzzerPin = 13;

// Variables for scanning
int pos = 0;           // Servo position
int scanDirection = 1; // 1 for moving right, -1 for moving left

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
  
  radarServo.attach(servoPin);
  Serial.begin(9600);
}

// Custom function to get the distance
int getDistance() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  long duration = pulseIn(echoPin, HIGH);
  int distance = duration * 0.034 / 2; // Calculate distance in cm
  
  return distance;
}

void loop() {
  int currentDistance = getDistance();

  // If an object is closer than 15 cm...
  if (currentDistance > 0 && currentDistance < 15) {
    // LOCK ON: Stop the servo and sound the alarm!
    digitalWrite(buzzerPin, HIGH);
    delay(100); // Hold the alarm 
  } else {
    // ALL CLEAR: Turn off alarm and keep scanning
    digitalWrite(buzzerPin, LOW);
    
    radarServo.write(pos);
    pos = pos + scanDirection; // Move to the next position
    
    // If the servo reaches the end of its sweep, reverse direction
    if (pos >= 180 || pos <= 0) {
      scanDirection = -scanDirection;
    }
    
    delay(20); // Adjust this to make the sweep faster or slower
  }
}
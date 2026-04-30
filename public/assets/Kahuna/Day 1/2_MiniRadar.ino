#include <Servo.h>

const int trigPin = 8;
const int echoPin = 9;
Servo headServo; 

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  headServo.attach(6); 
}

void loop() {
  // Sweep the servo from 45 degrees to 135 degrees
  for (int angle = 45; angle <= 135; angle += 5) {
    headServo.write(angle);
    delay(100); // Give the servo time to move
    
    // Check the distance at this specific angle
    int currentDistance = checkDistance();
    
    if (currentDistance > 0 && currentDistance < 15) {
      Serial.println("OBSTACLE DETECTED! Stopping sweep.");
      delay(3000); // Stop and stare for 3 seconds!
    }
  }
}

// A custom function we made to handle the math cleanly
int checkDistance() {
  long duration, distance;
  digitalWrite(trigPin, LOW); 
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); 
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  duration = pulseIn(echoPin, HIGH);
  distance = (duration / 2) / 29.1; 
  
  return distance;
}

#include <Servo.h>  // Bring in the servo toolkit

Servo testServo;  // Create a name for our motor

void setup() {
  // Tell the Arduino our motor's signal wire is on Pin 9
  testServo.attach(9);
}

void loop() {
  // Tell the servo to go to 0 degrees
  testServo.write(0);
  delay(1000); // Wait 1 second (1000 milliseconds)

  // Tell the servo to go to 90 degrees (Middle)
  testServo.write(90);
  delay(1000);

  // Tell the servo to go to 180 degrees (Maximum)
  testServo.write(180);
  delay(1000);
}


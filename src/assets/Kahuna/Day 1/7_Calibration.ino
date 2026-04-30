#include <Servo.h>
Servo legL, legR, footL, footR, armL, armR; 

void setup() {
  legL.attach(2);  
  legR.attach(3);
  footL.attach(4); 
  footR.attach(5);
  armL.attach(6);  
  armR.attach(7);
  
  // Lock all servos to exactly 90 degrees
  legL.write(90);  
  legR.write(90);
  footL.write(90); 
  footR.write(90);
  armL.write(90);  
  armR.write(90);
}

void loop() {}

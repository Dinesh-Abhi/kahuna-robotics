#include <Otto.h>
Otto Otto;
#include <Servo.h>
Servo AL, AR;

int adj[]={ 0, 0,};
int pos[]={ 90,90};
int shift = 60;
int shift_inc = 10;
int shift_delay = 50;


#define LeftLeg 2 // left leg pin, servo[0]
#define RightLeg 3 // right leg pin, servo[1]
#define LeftFoot 4 // left foot pin, servo[2]
#define RightFoot 5 // right foot pin, servo[3]
#define Buzzer 13 //buzzer pin

#define PIN_AL 6 // left arm
#define PIN_AR 7 // right arm
void move_servo(){ AL.write(pos[0]+adj[0]); AR.write(pos[1]+adj[1]);}

void setup() {
  Otto.init(LeftLeg, RightLeg, LeftFoot, RightFoot, true, Buzzer);
Otto.home();

  AL.attach(PIN_AL); // Attach to Left Arm Pin
  AR.attach(PIN_AR); // Attach to Right Arm Pin
  move_servo();
  delay(100);
  AL.write(90);
  AR.write(90);
  delay(shift_delay);
}

void loop() {
    Otto.moonwalker(1, 1000, 25, 1);
    AL.write(160);
    AR.write(20);
    delay(shift_delay);
    
    Otto.moonwalker(1, 1000, 25, -1);
    AL.write(20);
    AR.write(160);
    delay(shift_delay);
    
    Otto.crusaito(1, 1000, 25, 1);
    for(int angle=90; angle<90+shift; angle+=shift_inc){ pos[0] = angle; move_servo(); delay(shift_delay); }
    for(int angle=90+shift; angle>90-shift; angle-=shift_inc){ pos[0] = angle; move_servo(); delay(shift_delay); }
    for(int angle=90-shift; angle<90; angle+=shift_inc){ pos[0] = angle; move_servo(); delay(shift_delay); }
    
    Otto.crusaito(1, 1000, 25, -1);
    for(int angle=90; angle<90+shift; angle+=shift_inc){ pos[1] = angle; move_servo(); delay(shift_delay); }
    for(int angle=90+shift; angle>90-shift; angle-=shift_inc){ pos[1] = angle; move_servo(); delay(shift_delay); }
    for(int angle=90-shift; angle<90; angle+=shift_inc){ pos[1] = angle; move_servo(); delay(shift_delay); }

}
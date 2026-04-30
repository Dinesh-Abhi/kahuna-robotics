#include <Servo.h>
Servo AL, AR;

int adj[]={ 0, 0,};
int pos[]={ 90,90};
int shift = 60;
int shift_inc = 10;
int shift_delay = 50;


#define PIN_AL 6 // left arm
#define PIN_AR 7 // right arm
void move_servo(){ AL.write(pos[1]+adj[1]); AR.write(pos[2]+adj[2]);}

void setup() {
  AL.attach(PIN_AR);
AR.attach(PIN_AL);
move_servo();
delay(100);

}

void loop() {
    AL.write(90);
    AR.write(90);
    delay(shift_delay);delay(2*1000);
    AL.write(160);
    AR.write(20);
    delay(shift_delay);delay(2*1000);
    AL.write(90);
    AR.write(90);
    delay(shift_delay);delay(2*1000);
    AL.write(20);
    AR.write(160);
    delay(shift_delay);delay(2*1000);
    AL.write(90);
    AR.write(90);
    delay(shift_delay);
}
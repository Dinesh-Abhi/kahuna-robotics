#include <Otto.h>
#include <SoftwareSerial.h>
#include <Servo.h>

// ================= BLUETOOTH =================
SoftwareSerial BT(11, 12);
char command;

// ================= OTTO =================
Otto Otto;

// ================= ULTRASONIC =================
#define TRIG_PIN 8
#define ECHO_PIN 9

// ================= BUZZER =================
#define BUZZER_PIN 13

// ================= ARMS =================
Servo leftArm;
Servo rightArm;

#define LEFT_ARM_PIN 6
#define RIGHT_ARM_PIN 7

// ================= SPEED CONTROL =================
int walkSpeed = 900;     // Normal walking speed
int turnSpeed = 900;
int slowSpeed = 1100;

// ================= MOVEMENT STATE =================
enum MoveState {
  MOVE_STOP,
  MOVE_FORWARD,
  MOVE_BACKWARD,
  MOVE_LEFT,
  MOVE_RIGHT,
  MOVE_DANCE,
  MOVE_MARCH,
  MOVE_AVOID
};

MoveState currentMove = MOVE_STOP;
MoveState lastMove    = MOVE_STOP;

// ================= SETUP =================
void setup() {
  Serial.begin(9600);
  BT.begin(9600);

  // Otto legs
  Otto.init(2, 3, 4, 5, true, BUZZER_PIN);
  Otto.home();

  // Arms
  leftArm.attach(LEFT_ARM_PIN);
  rightArm.attach(RIGHT_ARM_PIN);
  resetAllServos();

  // Ultrasonic
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  // Buzzer startup sound
  tone(BUZZER_PIN, 1000, 300);
  delay(400);
}

// ================= LOOP =================
void loop() {
  // 1. Listen for Web Commands
  if (BT.available()) {
    command = BT.read();

    switch (command) {
      case 'F': currentMove = MOVE_FORWARD; break;
      case 'B': currentMove = MOVE_BACKWARD; break;
      case 'L': currentMove = MOVE_LEFT; break;
      case 'R': currentMove = MOVE_RIGHT; break;
      case 'D': currentMove = MOVE_DANCE; break;
      case 'M': currentMove = MOVE_MARCH; break;
      case 'A': currentMove = MOVE_AVOID; break;
      case 'S': handleStop(); break;
    }
  }

  // 2. Play sound on state change
  if (currentMove != lastMove) {
    playBuzzer(currentMove);
    lastMove = currentMove;
  }

  // 3. Execute movement
  switch (currentMove) {
    case MOVE_FORWARD: avoidMode(false); break;
    case MOVE_AVOID:   avoidMode(true);  break;
    case MOVE_BACKWARD: Otto.walk(1, slowSpeed, -1); break;
    case MOVE_LEFT:     Otto.turn(1, turnSpeed, 1); break;
    case MOVE_RIGHT:    Otto.turn(1, turnSpeed, -1); break;
    case MOVE_DANCE:    danceMode(); break;
    case MOVE_MARCH:    marchMode(); break;
    default: delay(20); break;
  }
}

// ================= STOP =================
void handleStop() {
  currentMove = MOVE_STOP;
  lastMove    = MOVE_STOP;
  noTone(BUZZER_PIN);
  resetAllServos();
}

// ================= BUZZER =================
void playBuzzer(MoveState m) {
  switch (m) {
    case MOVE_FORWARD: tone(BUZZER_PIN, 800, 200); break;
    case MOVE_BACKWARD: tone(BUZZER_PIN, 600, 200); break;
    case MOVE_LEFT: tone(BUZZER_PIN, 500, 200); break;
    case MOVE_RIGHT: tone(BUZZER_PIN, 500, 200); break;
    case MOVE_DANCE: tone(BUZZER_PIN, 1200, 300); break;
    case MOVE_MARCH: tone(BUZZER_PIN, 1000, 300); break;
    case MOVE_AVOID: tone(BUZZER_PIN, 1500, 300); break;
    default: break;
  }
}

// ================= OBSTACLE AVOID =================
void avoidMode(bool alertSound) {
  long d = readDistance();

  // Clear path → walk normally (slower & smooth)
  if (d > 15 || d == 0) {
    Otto.walk(1, walkSpeed, 1);
    return;
  }

  // Obstacle detected
  Otto.home();

  if (alertSound) {
    tone(BUZZER_PIN, 1500, 200);
    delay(200);
  }

  // Arm hit action
  leftArm.write(40); delay(120);
  leftArm.write(120); delay(180);
  leftArm.write(90);

  // Move back & turn (slower, controlled)
  Otto.walk(2, slowSpeed, -1);
  Otto.turn(3, turnSpeed, 1);
  Otto.walk(1, walkSpeed, 1);
}

// ================= DANCE =================
void danceMode() {
  for (int i = 0; i < 2; i++) {
    Otto.moonwalker(1, 700, 20, 1);
    Otto.moonwalker(1, 700, 20, -1);
  }
}

// ================= MARCH =================
void marchMode() {
  for (int i = 0; i < 6; i++) {
    Otto.walk(1, 800, 1);
    leftArm.write(70);
    rightArm.write(130);
    delay(200);

    Otto.walk(1, 800, 1);
    leftArm.write(130);
    rightArm.write(70);
    delay(200);
  }

  leftArm.write(90);
  rightArm.write(90);
}

// ================= ULTRASONIC =================
long readDistance() {
  digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  long dur = pulseIn(ECHO_PIN, HIGH, 20000);
  return dur * 0.034 / 2;
}

// ================= RESET =================
void resetAllServos() {
  Otto.home();
  leftArm.write(90);
  rightArm.write(90);
}
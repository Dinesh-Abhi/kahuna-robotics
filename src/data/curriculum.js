export const curriculum = {
  "otto-robotics": {
    title: "OTTO Robotics Learning Path",
    sections: [
      {
        title: "Orientation",
        topics: [
          {
            id: "setup-overview",
            title: "Setup & Overview",
            content: `# Setup & Overview

## 1. Install Arduino IDE
* Download the latest Arduino IDE (Version 2.x) from [arduino.cc/en/software](https://www.arduino.cc/en/software)
![Arduino IDE Download](/src/assets/Kahuna/Orientation/images/image12.png)
* Run the downloaded installer.
* **Important:** Click "Accept" or "Install" for **all** USB driver prompts that appear during setup.
* **Follow the steps shown in the video:** [Download Installation Video](/src/assets/Kahuna/Orientation/installation%20process.mp4)

---

## 2. Install Required Libraries
* Click on **Library**, as shown in the image below.
![Library Manager](/src/assets/Kahuna/Orientation/images/image10.png)

* Install the following libraries by searching for them one at a time:
![Search Library](/src/assets/Kahuna/Orientation/images/image8.png)

1. **OttoDIYLib**: Controls your robot.
2. Similarly search these below libraries:
   * **Adafruit SSD1306**: Controls the OLED display.
   * **Adafruit GFX Library**: Handles graphics and text for the display.


---

## 3. Configure IDE for ESP32
1. Open the Arduino IDE.
2. Go to **File > Preferences** (or Arduino IDE > Settings on a Mac).
3. Look for the box labeled **"Additional Boards Manager URLs"**.
4. Copy and paste this exact link into that box:
   \`https://dl.espressif.com/dl/package_esp32_index.json\`
5. Click **OK**.
6. Now we need to install boards for esp32 cam. Follow this image and install **esp32 by Espressif Systems**.
![ESP32 Install](/src/assets/Kahuna/Orientation/images/image11.png)

---

## 4. OttoDIY Calibration Software
To complete the setup, download the OttoDIY calibration zip file from this GitHub repository: [https://github.com/OttoDIY/OttoDIYCalibration](https://github.com/OttoDIY/OttoDIYCalibration)

After downloading, unzip the file and get ready we’ll fire up the calibration tool together at the resort for some hands-on robot!

![OttoDIY Calibration](/src/assets/Kahuna/Orientation/images/git-calibirate.png)
`
          },
          {
            id: "brain-nervous-system",
            title: "Brain & Nervous System",
            content: `# Brain & Nervous System

## 1. The Arduino Nano (The Brain)
The Arduino Nano is a tiny, programmable computer that acts as the control center for your robot.
![Arduino Nano Front/Back](/src/assets/Kahuna/Orientation/images/image5.png)

* **Its Job:** It stores the code you write on your laptop. When the robot is turned on, the Nano reads this code step-by-step and sends out electrical signals to command the motors and sensors.
* **The USB Port:** Think of this as the communication link. You will plug a cable in here to "upload" your instructions from your computer straight into the Nano's memory.
* **The Pins:** These are the small metal legs sticking out of the bottom. They act like the brain's nerves, allowing it to send and receive signals from the rest of the robot.
* **Digital & Analog:** The Nano uses two main types of pins (analog and digital) which connect directly to the expansion shield to help wire the whole system together.
![Nano Pins Diagram](/src/assets/Kahuna/Orientation/images/image1.png)

---

## 2. Expansion Shield (The Docking Station)
While the Nano's "brain" is smart, it has a physical limit: it's incredibly difficult to wire 6 motors and multiple sensors directly to those tiny metal legs all at once. That’s where the Expansion Shield comes to the rescue!
![Expansion Shield](/src/assets/Kahuna/Orientation/images/image9.png)

* **The Problem Solver:** Think of the shield like a specialized power strip for your robot. You plug the Nano directly into the center, and the shield organizes all those complicated pins into neat, easy-to-use rows.
* **The V-G-S Magic:** Look closely at the pins on the shield. You will see they are arranged in columns of three. This is the **V-G-S** system, and it makes wiring a breeze:
![VGS System](/src/assets/Kahuna/Orientation/images/image3.png)
   * **V (Voltage):** Provides the power. *(Usually the **Red** wire)*
   * **G (Ground):** The negative power line that completes the circuit. *(Usually the **Brown or Black** wire)*
   * **S (Signal):** The data line! This wire carries the actual instructions from your code to the motor or sensor. *(Usually the **Yellow or Orange** wire)*

### Assembly
Let's put the brain and the nervous system together.
1. Take your Arduino Nano and your Expansion Shield.
2. Look at the pins on the bottom of the Nano and the socket holes in the center of the Shield.
3. **CRITICAL:** Make sure the USB port of the Arduino Nano is facing the correct direction (usually matching the printed outline or the outer edge of the shield).
4. Gently but firmly press the Nano down into the shield until it is fully seated. **Do not bend the metal legs!**
![Nano Shield Assembly](/src/assets/Kahuna/Orientation/images/image4.png)

---

## 3. Configure the Boards
1. Open the Arduino IDE.
2. Go to **Tools > Board > Arduino AVR Boards > Arduino Nano**.
3. Go to **Tools > Processor > ATmega328P (Old Bootloader)**.
![Board Selection Menu](/src/assets/Kahuna/Orientation/images/image13.gif)
**Note:** *If uploads fail later, switch this to standard ATmega328P.*

---

## 4. Servo Motor
![Servo Motor](/src/assets/Kahuna/Orientation/images/image6.png)
![Servo Internal/Wiring](/src/assets/Kahuna/Orientation/images/image2.png)
![Servo Wiring Detail](/src/assets/Kahuna/Orientation/images/image7.png)

* **Function:** Servos are the "joints" of the robot. Unlike regular motors that spin endlessly, servos move to precise angles (usually 0° to 180°).
* **Rule 1:** Never rotate the servo arms forcefully by hand, as it strips the internal gears.
* **Rule 2 (Calibration):** Before building the robot, all servos must be connected and programmed to exactly **90 degrees** (center point).

---

## 5. First Test: Upload Code in NANO
1. Connect the Arduino Nano to the computer using the USB cable.
2. See the video for detailed information. [Download Code Upload Video](/src/assets/Kahuna/Orientation/code_upload.mp4) 
3. Upload the code named as **sweeptest.ino** in the IDE.
4. See the video to run the code into nano from arduino IDE ports checking and uploading.
5. Go to **Tools > Port** and select the active COM port (check for **USB** at last of **COM**).
   * *If ports are not visible then try another port on your pc.*
   * *Close the arduino and reopen the IDE.*
   * *Restart the pc again so the usb drivers will allow communication.*
6. Attach the white horn to the servo motor.
7. After uploading the code, connect the servo motor's GVS (Ground, Voltage, Signal) leads to **pin 9** on the **Arduino Nano**.
8. The servo motor should now sweep between 0, 90, 180, and back to 0 degrees, similar to a windshield wiper's movement.

\`\`\`cpp:sweepTest.ino
#include <Servo.h>
Servo myservo;

void setup() {
  myservo.attach(9);
}

void loop() {
  myservo.write(0);
  delay(1000);
  myservo.write(90);
  delay(1000);
  myservo.write(180);
  delay(1000);
}
\`\`\``
          }
        ]
      },
      {
        title: "Day 1: Sensors & Bluetooth",
        topics: [
          {
            id: "ultrasonic-sensor",
            title: "Meet the Eyes (Ultrasonic Sensor)",
            content: `# Meet the Eyes (Ultrasonic Sensor Test)

Now that we know how to move, we need to know how to "see". We will use the HC-SR04 Ultrasonic Sensor to measure how far away objects are.

![Ultrasonic Sensor](/src/assets/Kahuna/Day%201/images/image15.png)

### 1. How Does it "See"?
This sensor looks like it has two little speakers, but it actually uses sound waves that are too high for human ears to hear (ultrasound).

*   **The Trigger (Speaker):** Sends out a quick burst of sound.
*   **The Echo (Microphone):** Listens for that sound to bounce off a wall or object and come back.

By measuring exactly how many microseconds it takes for the sound to return, the Arduino can calculate exactly how far away the object is!

### 2. Wiring the Sensor
Connect the 4 pins to your Nano Shield. We use the **V-G-S** rows for easy connection.

* **VCC:** Connect to the 5V row.
* **GND:** Connect to the G (Ground) row.
* **Trig:** Connect to digital Pin 8 - S.
* **Echo:** Connect to digital Pin 9 - S.

![Ultrasonic Wiring Diagram](/src/assets/Kahuna/Day%201/images/image18.jpg)

### 3. The Test Code (Distance Reader)
Upload **1_UltrasonicTest.ino** to your Arduino. Once uploaded, open the **Serial Monitor** (magnifying glass icon in the top right) to see the distance measurements live!
*   **Observing Distance Readings**
    * Place an object or your hand in front of the sensor.
    * Move it closer to and farther from the sensor.
    * Observe the values displayed on the Serial Monitor.
    * Verify that the distance readings change accordingly as the object moves. 
[Download 1_UltrasonicTest.ino](/src/assets/Kahuna/Day%201/1_UltrasonicTest.ino)

\`\`\`cpp:1_UltrasonicTest.ino
const int trigPin = 8;
const int echoPin = 9;

void setup() {
  Serial.begin(9600); // Start talking to the computer
  pinMode(trigPin, OUTPUT); // Trigger sends sound OUT
  pinMode(echoPin, INPUT);  // Echo receives sound IN
}

void loop() {
  long duration, distance;
  
  // 1. Send a quick sound wave
  digitalWrite(trigPin, LOW); 
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); 
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  // 2. Listen for the echo
  duration = pulseIn(echoPin, HIGH);
  
  // 3. Calculate distance in centimeters
  distance = (duration / 2) / 29.1; 
  
  // 4. Print the result to the screen
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");
  
  delay(500); // Wait half a second before checking again
}
\`\`\``
          },
          {
            id: "mini-radar",
            title: "The Mini Radar",
            content: `# The Mini Radar (Servo + Ultrasonic)

Now, let's combine movement with vision! We will mount the ultrasonic sensor on top of the servo motor. The servo will sweep side-to-side (like a radar), and the sensor will constantly check for obstacles.

### 1. The Logic
*   The Servo sweeps from 0° to 180°.
*   At every step, the Ultrasonic sensor checks the distance.
*   If an object gets too close (less than 15cm), the servo will "lock on" and stop moving!

### 2. Setup & Wiring
*   **Ultrasonic sensor:** Trig (Pin 8), Echo (Pin 9).
*   **Servo motor:** Signal wire to **Pin 6 - S**.

[Download 2_MiniRadar.ino](/src/assets/Kahuna/Day%201/2_MiniRadar.ino)

\`\`\`cpp:2_MiniRadar.ino
#include <Servo.h>

const int trigPin = 8;
const int echoPin = 9;
const int servoPin = 6;

Servo myServo;

void setup() {
  myServo.attach(servoPin);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  Serial.begin(9600);
}

void loop() {
  for(int i=15; i<=165; i++) {  
    myServo.write(i);
    delay(30);
    int distance = calculateDistance();
    if (distance < 15) {
      // Object detected! Stop and wait
      while(calculateDistance() < 15) {
        delay(100);
      }
    }
  }
  for(int i=165; i>=15; i--) {  
    myServo.write(i);
    delay(30);
    int distance = calculateDistance();
    if (distance < 15) {
      while(calculateDistance() < 15) {
        delay(100);
      }
    }
  }
}

int calculateDistance(){ 
  digitalWrite(trigPin, LOW); 
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); 
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  return (duration/2) / 29.1;
}
\`\`\``
          },
          {
            id: "sentry-alarm",
            title: "The Sentry Alarm ",
            content: `# The Sentry Alarm (Servo + Ultrasonic + Buzzer)

## Enhancing the Mini Radar System
Let’s take our Mini Radar to the next level by adding a buzzer for sound alerts!
The servo motor will continue to sweep from side to side, while the ultrasonic sensor continuously detects nearby objects. When an object comes too close, the system will respond instantly:
* The servo will stop and lock onto the detected object.
* The buzzer will activate and sound a loud alarm.
* The alarm will continue until the object moves away to a safe distance.

### 1. The Setup
#### Ultrasonic Sensor Connections
Keep the ultrasonic sensor connected as it is:
* **Trig pin** → Pin 8 (Signal / S)
* **Echo pin** → Pin 9 (Signal / S)

#### Servo Motor Connection
Ensure the servo motor’s signal wire is connected to **Pin 6**.

#### Buzzer Connection
* Connect the **longer leg (positive)** of the buzzer to **Pin 13 (Signal / S)**.
* Connect the **shorter leg (negative)** to a **GND (Ground)** pin on the Arduino.



### 2. The Sentry Code
Upload the **3_ServoUSBuzzer.ino** code and watch how the Arduino now manages three different components at once: moving the motor, reading the sensor, and triggering the alarm.

[Download 3_ServoUSBuzzer.ino](/src/assets/Kahuna/Day%201/3_ServoUSBuzzer.ino)

\`\`\`cpp:3_ServoUSBuzzer.ino
#include <Servo.h>

const int trigPin = 8;
const int echoPin = 9;
const int servoPin = 6;
const int buzzerPin = 13;

Servo myServo;

void setup() {
  myServo.attach(servoPin);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
}

void loop() {
  for(int i=15; i<=165; i++) {  
    myServo.write(i);
    delay(30);
    if (calculateDistance() < 15) {
      alarm();
    }
  }
  for(int i=165; i>=15; i--) {  
    myServo.write(i);
    delay(30);
    if (calculateDistance() < 15) {
      alarm();
    }
  }
}

void alarm() {
  digitalWrite(buzzerPin, HIGH);
  delay(100);
  digitalWrite(buzzerPin, LOW);
  delay(100);
}

int calculateDistance(){ 
  digitalWrite(trigPin, LOW); 
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); 
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  return (duration/2) / 29.1;
}
\`\`\`

Fantastic! You have just built an automated security system. You now have a working 'eye' (Ultrasonic Sensor), a 'neck' (Servo Motor), and a 'voice' (Buzzer). By combining inputs (sensors) with multiple outputs (movement and sound), you are writing code that makes complex, real-world decisions!`
          },
          {
            id: "bluetooth-control",
            title: "Bluetooth: Naming & Control",
            content: `# Wireless Control (Bluetooth & Servos)

## What is Bluetooth?
Bluetooth is a low-power, short-range wireless communication technology used to connect and exchange data between two or more electronic devices. It is widely used in various applications such as wireless headphones, smartphones, speakers, and other smart devices.

![Bluetooth Module](/src/assets/Kahuna/Day%201/images/image11.png)

## Why is it needed for Otto?
In this session, you will set up the HC-05 Bluetooth module and connect it to a mobile or web app. You will learn how to control a servo motor wirelessly. This is the basic setup needed to make Otto walk using your phone.

---

### Part 1: Naming Your Bluetooth Module (Attention Mode)
Before we can connect, we need to give the Bluetooth module a custom name and password. To do this, we put the module into a configuration state called "AT Mode."

### Step 1: Wiring and Entering AT (Attention) Mode
1. Important: Turn off Nano by removing data cable before connecting the Bluetooth Module pins to Nano.
2. Connect the necessary pins
![Bluetooth Wiring Table](/src/assets/Kahuna/Day%201/images/bluetooth_wiring_table.png)
3. Connect your nano to your pc.
4. The Bluetooth module will be blinking faster 


![Wiring Diagram](/src/assets/Kahuna/Day%201/images/image22.png)



---

### Entering Bluetooth Module AT Mode using button press
![AT Mode Button](/src/assets/Kahuna/Day%201/images/image16.png)

1.  Disconnect the power supply.
2.  **Remove the red jumper wire from the 5V pin** of the Bluetooth module.
3.  Press and hold the **button** on the module.
4.  While holding the button, press and hold the **RESET/EN button**.
5.  **Reconnect the 5V power** while still holding the button.
6.  Release the button after the module powers on.

**Expected Result:** The LED on the Bluetooth module will blink **slowly** (about once every 2 seconds). This means the module is now in AT Mode!

### Step 2: The AT Mode Code
Upload the **4_Bluetooth_AT_Mode.ino** file to your Arduino nano.

[Download 4_Bluetooth_AT_Mode.ino](/src/assets/Kahuna/Day%201/4_Bluetooth_AT_Mode.ino)

### Step 3: Sending the Commands
1. In the Arduino IDE, go to Tools -> Arduino Serial Monitor.
2. Set the baud rate at the bottom right to 9600 and select 'Both NL & CR'.

![Serial Monitor Settings](/src/assets/Kahuna/Day%201/images/image17.png)

#### Set Name
To rename the device:
1. Type the command: AT+NAME=YourName
   * Example: AT+NAME=OTTO101 (Ensure "OTTO" is included in the new name).
2. Press Enter.
3. Wait for the OK response.

#### Set Password
* Type: AT+PSWD="1234" → Press Enter → Wait for OK

#### Check Name
* Type: AT+NAME → Press Enter
   * Response: +NAME:YourName

#### Check Password
* Type: AT+PSWD → Press Enter
   * Response: +PSWD:1234

---



### Part 2: Switch to Operating Mode & Pair Bluetooth

#### Exit AT Mode
1. Unplug the Arduino from power.
2. Remove the wire connecting the EN pin to 3.3V.
3. Plug the Arduino back in.
4. The HC-05 LED will blink rapidly (Pairing Mode).

**Important:** Keep TX and RX wires on Pins 11 and 12 (no need to change them).

#### Pair with Computer
1. Open your computer’s Bluetooth > Go to Settings.
2. Click “Add Device”.
3. Select your module name (e.g., OttoRobot).
4. Enter the password you set (e.g., 9876).

Enter the pin that you have set earlier when the bluetooth is in AT Mode.
After the pairing is completed you can control it from the web.

![Pairing Step 1](/src/assets/Kahuna/Day%201/images/image19.png)
![Pairing Step 2](/src/assets/Kahuna/Day%201/images/image13.png)
![Pairing Step 3](/src/assets/Kahuna/Day%201/images/image21.png)
![Pairing Step 4](/src/assets/Kahuna/Day%201/images/image23.png)

#### Quick Note: Buzzer Connection (Pin 13)
* **Positive (+) pin** → Connect to **Signal (S) 13 pin** on Arduino
* **Negative (–) pin** → Connect to **GND pin**

---

### Part 4: Upload the code in nano
Upload the code named **5_bluetooth_servo_buzzer.ino** to your Nano.

[Download 5_bluetooth_servo_buzzer.ino](/src/assets/Kahuna/Day%201/5_bluetooth_servo_buzzer.ino)

---

### Part 5: Teleoperate through a web page
To control the servo and buzzer, we will use a custom web dashboard.

1. Download the file given named **6_bluetooth.html**.
2. Open it and you will see an interface in your browser.

[Download 6_bluetooth.html](/src/assets/Kahuna/Day%201/6_bluetooth.html)

![Web Controller Interface](/src/assets/Kahuna/Day%201/images/image14.png)

---

### Part 6: Testing the Connection

#### Using the Web Controller
1. Click **“Select Robot”** (or **“Discover Your Robot”**) on the web page.
2. In the popup, choose your paired Bluetooth device.
3. The webpage should show the otto controller page with Terminal to type text in them where u can send the commands and control the sensors.

#### Send Commands
Find the **Manual Command** box.
* **Type M** → Click Send → The servo will move.
* **Type B** → Click Send → The buzzer will make a sound.`
          },
        ]
      },
      {
        title: "Day 2: Robot Assembly",
        topics: [
          {
            id: "day2-protips",
            title: "Pro-Tips & Prerequisites",
            content: `# Pro-Tips & Prerequisites: Read Before You Build!

Building a robot is 50% assembly and 50% troubleshooting. Keep these golden rules in mind to ensure a smooth build and avoid damaging your kit—especially when working with the tight tolerances of an Otto chassis.

### ⚙️ Hardware Rules (The Physical Build)
*   **Be Gentle with Screws (Do Not Overtighten!):** You are screwing metal into 3D-printed plastic. If you apply too much pressure, you will strip the plastic threads, the screw will fall out, and the part will be ruined. Turn the screwdriver until it feels snug, then stop. **Note:** We do not have spare plastic parts to replace broken ones!
*   **The "Tricky Screw":** Securing the feet requires inserting a screw through a tight angle in the plastic. Take your time, keep the screwdriver straight, and don't apply too much pressure or you will strip the plastic threads.
*   **Double-Check Servo Wires:** The most common mistake is plugging the motors in backward. Always check the colors on the Nano Shield:
    *   **Brown/Black** wire goes to **G (Ground)**.
    *   **Red** wire goes to **V (Voltage/5V)**.
    *   **Orange/Yellow** wire goes to **S (Signal)**.
*   **Sensor Quirks are Normal:** The Ultrasonic sensor uses sound waves to "see". Because sound bounces strangely off angled surfaces or soft materials, the distance readings might occasionally fluctuate or jump. Test it thoroughly, but don't panic if it gives a weird number once in a while.

### ⚖️ Assembly & Testing Workflow
*   **The "Good Enough" Calibration Rule:** When centering your servos and attaching the legs/arms, aim for visual perfection. However, 3D prints aren't perfectly symmetrical. If Otto walks forward properly and waves his arms without hitting his own body, your calibration is successful! You do not need to obsess over a 1-degree tilt.
*   **The Calibration Loop:** **STOP BUILDING!** Do not attach the arms or seal the head yet. You must test if the lower body is assembled correctly and balanced first.
*   **The Reset Rule:** If Otto falls over or walks sideways, stop immediately. Unscrew the legs, run the 90-degree calibration code again, and reattach the parts perfectly straight.

### 💻 Software Rules (Coding & Uploading)
*   **Select the Right Board & Port:** If your code refuses to upload, go to the **Tools** menu in your Arduino IDE. Make sure the Board is set to **"Arduino Nano"** and you have selected the correct **COM Port** your robot is plugged into.
*   **The Golden Upload Rule:** Always remember to temporarily **unplug the RX and TX wires** on Pins 0 and 1 when uploading new code to your Arduino!
*   **Syntax Errors:** A single missing semicolon (;) or a misspelled word will cause the whole code to fail. Read the red error text at the bottom of the screen—it usually tells you exactly which line of code has the mistake!
*   **Missing Libraries:** If the code throws an error saying "No such file or directory", it means you forgot to install a required library.
*   **Copying Code:** To easily copy the code snippets provided in this document, simply triple-click anywhere inside the code block to select all the text at once, then copy and paste it directly into your Arduino IDE.

### 📚 Required Software Libraries
Before writing any code, you must ensure your Arduino IDE has the right "dictionaries" installed to understand the commands.

#### 1. Built-In Libraries (No installation needed)
These come pre-installed with the Arduino software. You just need to include them at the top of your code.
*   \`<Servo.h>\`: Controls the precise angles of the motors.
*   \`<SoftwareSerial.h>\`: Allows us to use Pins 11 & 12 for Bluetooth communication.

#### 2. Downloadable Libraries (Must be installed)
You need to add this library manually to make Otto walk and dance easily.
*   **Otto.h (The Otto DIY Library)**: 
    *   **How to install:** Open the Arduino IDE. Go to **Sketch -> Include Library -> Manage Libraries**. 
    *   Type **"Otto DIY"** into the search bar. 
    *   Find the library created by **OttoDIY, camilo** and click **Install**.

---

### Troubleshooting Upload Errors
If your code is not uploading, check these common problems:
1.  **Processor Setting:** Go to **Tools -> Processor**. Try switching between **"ATmega328P"** and **"ATmega328P (Old Bootloader)"**.
2.  **Serial Monitor:** Close the Serial Monitor before uploading, as it can occasionally block the communication port.`
          },
          {
            id: "assembly-part1",
            title: "Assembly Part 1",
            content: `# Building the Robot

In this session, you will build the robot from scratch.

**Important Rule:**
Always test before building.
If you rush and make a mistake, you may need to take the robot apart to fix it.

**Instructions:**
Follow each step in order.
Take your time and work carefully.

### Phase 1: The Golden Rule - Calibration
**Important: Center the Servos (Calibration) Before Building**
Servo motors move from 0° to 180°.
Set each servo to 90° (center position) before assembly.
If not centered, Otto may walk unevenly or fall.

**Servo Setup Steps**
1. Connect all 6 servos to the Nano Shield (Pins 2–7).
2. Open and upload the 7_calibration.ino file.
3. Make sure all servos move to the center (90°) position.
4. Remove the servos from the IO shield and attach them to the 3D-printed parts one by one.



### Phase 2: Upper Body - Adding the Arms

![Torso Servo Installation](/src/assets/Kahuna/Day%202/images/image1.png)

#### Installing Torso Extension (Arms) Servos
1. Take two servos (Pins 6 and 7).
2. Upload the 7_calibration.ino file to center them (90°).
3. Install the servos securely into the torso extension block (middle section).

![Arm Assembly](/src/assets/Kahuna/Day%202/images/image2.png)

#### Attaching and Testing the Arms
1. Attach the 3D-printed arms to the sides using screws.
2. Connect the servos:
   * Left arm → Pin 6
   * Right arm → Pin 7
3. Upload the 8_ArmsTest.ino file to the Nano.
4. Observe the movement:
   * Arms move **up → center → down**.

[Download 8_ArmsTest.ino](/src/assets/Kahuna/Day%201/8_ArmsTest.ino)

---

### Phase 3: Lower Body Core Construction
#### Step 1: Torso & Leg Servos
* Take the two servos connected to **Pins 2 and 3**.
* These servos will act as Otto’s hips (leg movement).

![Torso & Leg Servos Assembly](/src/assets/Kahuna/Day%202/images/image3.png)

**Important Modification**
* Take the white plastic servo horns (cross-shaped pieces).
* Use wire cutters to trim the edges.
* Make sure they fit properly into the slots in the 3D-printed torso block.

![Trimming Servo Horns](/src/assets/Kahuna/Day%202/images/image4.png)

Push the servos down into the torso. Using the provided screws (x4), secure the trimmed white horns into place.

![Leg Assembly & Alignment](/src/assets/Kahuna/Day%202/images/image5.png)

#### Step 2: The Feet
1. Take the two servos connected to **Pins 4 and 5**.

![Foot Assembly](/src/assets/Kahuna/Day%202/images/image6.png)

2. Push one servo into each 3D-printed foot piece.

3. **Wire Routing:** Ensure the wires are routed neatly through the designated grooves in the plastic. If a wire gets pinched between plastic parts, it will cut the connection!
4. **Gentle Verification:** Check the rotation gently. The servo should have room to go 90 degrees left and right.

**⚠ Do NOT force it!** If it feels stuck, stop and check your alignment.

![Wire Routing & Rotation Check](/src/assets/Kahuna/Day%202/images/image7.png)

---

### Phase 4: Leg Assembly & The Tricky Screw
![The Tricky Screw Assembly](/src/assets/Kahuna/Day%202/images/image8.png)

#### Attaching Legs and Feet
1. Attach the 3D-printed leg pieces to the torso servos.
2. Attach the feet to the bottom of the leg pieces.
   * **Important Tip (Tricky Screw):**
     * Insert the screw carefully at an angle.
     * Keep the screwdriver straight.
     * Do not apply too much pressure to avoid damaging the plastic.
3. Route the 4 servo wires through the body.
4. Connect them to the Nano Shield:
   * **Legs** → Pins 2, 3
   * **Feet** → Pins 4, 5

---

### Phase 5: Important Checkpoint
🛑 **Stop building. Test the robot now!**

#### Checkpoint 1: Walk Test
1. Upload **9_Walk.ino** to the Nano.
2. Observe how Otto walks.
3. **If Otto walks smoothly:**
   * ✅ Good! Move to the next checkpoint.
4. **If Otto falls or walks sideways:**
   * 🛑 Stop immediately.
   * Unscrew the legs.
   * Run the 90° calibration code again.
   * Reattach the parts straight and properly aligned.

[Download 9_Walk.ino](/src/assets/Kahuna/Day%201/9_Walk.ino)

---

### Phase 6: Attach the Arms to your torso
Upload the **10_Arms_Legs.ino** file to verify the movements of the feet, legs, and arms.

[Download 10_Arms_Legs.ino](/src/assets/Kahuna/Day%201/10_Arms_Legs.ino)`
          },
          {
            id: "assembly-part2",
            title: "Assembly Part 2",
            content: `# Otto Assembly - Part 2: Final Integration & Smart Control

We have reached the final stage! Your robot has a body, legs, and arms. Now, we need to install its senses into the head and upload the master "Brain" code that allows it to listen to wireless commands from a web page.

### Step 1: Adding Vision & Voice
**(Ultrasonic Sensor & Buzzer)**
Before we seal the head, let's give Otto his eyes and his voice so he can react to the world and beep when he receives a command.

![Ultrasonic Sensor & Polarity](/src/assets/Kahuna/Day%202/images/image9.png)

#### Vision (HC-SR04 Ultrasonic Sensor)
**Installing the Ultrasonic Sensor**
Push the ultrasonic sensor into the eye holes on the robot’s head.

**Connections:**
* **VCC** → 5V
* **GND** → GND
* **Trig** → Pin 8 (S)
* **Echo** → Pin 9 (S)

**How It Works (Simple)**
* The sensor sends out a sound wave.
* The wave hits an object and comes back.
* The Arduino measures the time taken.
* Using this, it calculates the distance to the object.

![Nano Mounting](/src/assets/Kahuna/Day%202/images/image10.png)

#### Voice (Piezo Buzzer)
![Buzzer Mounting](/src/assets/Kahuna/Day%202/images/image11.png)

**Installing the Buzzer (Voice)**
* Connect the buzzer so Otto can make sounds:
  * **Positive leg (+)** → Pin 13 (S)
  * **Negative leg (–)** → GND (G) on Pin 13

**How It Works (Simple)**
* The buzzer has a small crystal inside.
* When electricity is applied, it vibrates.
* These vibrations create sound.
* Faster vibrations = higher-pitched sound.

Now Otto can not only move and sense—but also “speak” with sound!

---

### Step 2: Teleoperation of Otto Robot
**Bluetooth Setup & Master Code**
Now that the robot is fully built:
* Connect the HC-05 Bluetooth module
* Upload the main code to control Otto using commands like ‘F’ or ‘B’

**Bluetooth Wiring**
* **TX** → Pin 11 (S)
* **RX** → Pin 12 (S)
* **VCC (5V)** → 5V (V)
* **GND** → GND (G)

**Pro Tip 💡**
* We use Pins 11 and 12 instead of Pins 0 and 1.
* This lets you upload code without disconnecting Bluetooth.

**How It Works (Simple)**
* Bluetooth sends data using radio signals.
* The HC-05 receives the signal and converts it into data for Arduino.
* **TX (Transmit)** = sends data
* **RX (Receive)** = receives data
* TX of the module connects to RX of Arduino (like mouth → ear).

Now Otto can receive commands wirelessly—this is where it truly comes alive!

#### The Master Web Control Code
Grab the **11_Teleoperator.ino** file from the drive link and flash that code onto the nano.

[Download 11_Tele_operater.ino](/src/assets/Kahuna/Day%201/11_Tele_operater.ino)

---

### Step 3: Launching the Web Control Panel
Your robot is ready—now it’s time to control it!

1. **Open the Web App**
   * Open bluetooth.html
   * Connect to your Bluetooth device
   * Send commands to control Otto

2. **Why Use Bluetooth?**
   * The USB cable is only for uploading code and power.
   * Otto needs to move freely, so wires will get in the way.
   * Bluetooth lets you control Otto wirelessly—no cables needed!

3. **Connect to Your Robot**
   1. Click “Connect Bluetooth” on the web page.
   2. A popup will show nearby devices.
   3. Select your robot’s name (e.g., OttoRobot).
   4. Click Pair/Connect.

**Result:**
* The HC-05 light will change (solid or slow blink).
* This means the connection is successful.

Now you can control Otto wirelessly—time to make it walk and dance!

---

### Step 4: Drive the Robot (Commands)
When you send a letter from the web app, the robot performs an action.

**Action Commands**
* **F** → Move Forward
  * Walks forward
  * Beep: 800Hz
* **B** → Move Backward
  * Walks backward slowly
  * Beep: 600Hz
* **L** → Turn Left
  * Turns left
  * Beep: 500Hz
* **R** → Turn Right
  * Turns right
  * Beep: 500Hz
* **D** → Dance Mode
  * Performs a dance
  * Beep: 1200Hz
* **M** → March Mode
  * Walks and moves arms
  * Beep: 1000Hz
* **A** → Avoidance Mode
  * Walks automatically
  * Stops if obstacle is close
  * Beep: 1500Hz
* **S** → Stop
  * Stops all movement
  * Resets to default position (90°)

**Congratulations!**
You have successfully built and programmed your own smart robot!`
          }
        ]
      },
      {
        title: "Day 3: Advanced Vision",
        topics: [
          {
            id: "vlm-introduction",
            title: "Introduction to VLM",
            content: `# Introduction to VLM

![VLM Concept 1](/src/assets/Kahuna/Day%203/images/intro/image7.png)

![VLM Concept 2](/src/assets/Kahuna/Day%203/images/intro/image8.png)

![VLM Concept 3](/src/assets/Kahuna/Day%203/images/intro/image6.png)

## Calling a VLM

To access the VLM page, connect your PC to:
* **Name:** kahuna1
* **Password:** Kahuna123$
* **Note:** Connected via kahuna 1-3.

Then open [http://192.168.0.5](http://192.168.0.5) in Chrome to access the local web server.

![VLM Interface](/src/assets/Kahuna/Day%203/images/intro/image5.png)

Upload an image and type a prompt/question for the VLM.

We can use this image as an example for testing the VLM:

![Testing Example](/src/assets/Kahuna/Day%203/images/intro/image2.jpg)

![VLM Output 1](/src/assets/Kahuna/Day%203/images/intro/image1.png)

![VLM Output 2](/src/assets/Kahuna/Day%203/images/intro/image3.png)

![VLM Output 3](/src/assets/Kahuna/Day%203/images/intro/image4.png)`
          },
          {
            id: "esp32-cam-setup",
            title: "ESP32-CAM Setup",
            content: `# ESP32-CAM Setup

Introduction to ESP32-CAM

![Image](/src/assets/Kahuna/Day%203/images/main/image11.png)

![Image](/src/assets/Kahuna/Day%203/images/main/image30.png)

### Camera Web Server

Before we start, make sure your PC wifi is connected to **kahuna1** (Password: **Kahuna123$**).

1. From the **Programs/02_Camera_Web_Server** folder, upload **02_Camera_Web_Server.ino** to your ESP32-CAM.
2. Make sure to select **AI Thinker ESP32 CAM** board and the appropriate COM port.

[Download 02_Camera_Web_Server.zip](/src/assets/Kahuna/Day%203/02_Camera_Web_Server.zip)

![Board Selection](/src/assets/Kahuna/Day%203/images/main/image12.png)

3. Once successfully uploaded, you should see "Hard resetting via RTS pin" in the console.

![Console Output](/src/assets/Kahuna/Day%203/images/main/image23.png)

4. Open the **Serial Monitor** and set the baud rate to **115200**.
5. If you see no output, press the **RST** button on the ESP board.

![Serial Monitor IP](/src/assets/Kahuna/Day%203/images/main/image24.png)

6. Open the IP address link in **Chrome** browser:

![Chrome View](/src/assets/Kahuna/Day%203/images/main/image8.png)

![Start Stream](/src/assets/Kahuna/Day%203/images/main/image32.png)

7. Scroll down and click the **Start Stream** button.

![Stream Result](/src/assets/Kahuna/Day%203/images/main/image42.png)

![Stream Detail](/src/assets/Kahuna/Day%203/images/main/image38.png)

**Fun Fact 👍:** As long as you are on the same network (kahuna1/2/3), others can access your camera feed too! Try exchanging links.

[Download ESP32 Expressif Install](/src/assets/Kahuna/Day%203/esp32-expressif-install.bat)`
          },
          {
            id: "esp32-cam-local-storage",
            title: "ESP32-CAM Local Storage",
            content: `# ESP32-CAM Local Storage

Capture picture using ESP32-CAM and store it in local Web Server

![Local Storage](/src/assets/Kahuna/Day%203/images/main/image39.png)

Before we start, connect your PC to Wi-Fi: **kahuna1** (Password: **Kahuna123$**).

### Steps
1. Open the **Programs/03_ESP_pic_store** folder and upload **03_ESP_pic_store.ino** to the ESP32-CAM.
2. After uploading, open the Serial Monitor and type **c** or **C** to capture an image and send it to the server.
3. If the upload is successful, you’ll get a link. Paste it into Chrome browser to view the uploaded image.

[Download 03_ESP_pic_store.ino](/src/assets/Kahuna/Day%203/Programs/03_ESP_pic_store/03_ESP_pic_store.ino)

![Upload Result](/src/assets/Kahuna/Day%203/images/main/image20.png)

![Image Detail](/src/assets/Kahuna/Day%203/images/main/image14.png)

![Final Link](/src/assets/Kahuna/Day%203/images/main/image25.png)`
          },
          {
            id: "vlm-object-detection",
            title: "VLM Object Detection",
            content: `# VLM Object Detection

Engaging VLM through ESP32-CAM

![AI Vision](/src/assets/Kahuna/Day%203/images/main/image7.png)

### Uploading Code
1. Connect your PC to Wi-Fi: **kahuna1** (Password: **Kahuna123$**).
2. Open the **Programs/04_ESP_to_VLM** folder and load **04_ESP_to_VLM.ino** in your IDE.

[Download 04_ESP_to_VLM.ino](/src/assets/Kahuna/Day%203/Programs/04_ESP_to_VLM/04_ESP_to_VLM.ino)

![IDE Setup](/src/assets/Kahuna/Day%203/images/main/image19.png)

3. Select **AI Thinker ESP32-CAM** board and upload.

![Upload Button](/src/assets/Kahuna/Day%203/images/main/image34.png)

4. Open the Serial Monitor and set baud rate to **115200**.
5. Press the **RST** button if the monitor is empty.

![Serial Ready](/src/assets/Kahuna/Day%203/images/main/image27.png)

6. Type **c** or **C** and press Enter to capture an image and send it to the VLM.
7. The VLM will analyze the image and send back a description!

![VLM Response](/src/assets/Kahuna/Day%203/images/main/image35.png)`
          },
          {
            id: "esp32-cam-to-nano-communication",
            title: "ESP32-CAM to NANO Communication",
            content: `# ESP32-CAM to NANO Communication

Basic Communication between ESP32-CAM and Arduino NANO - using Logic Level Converter

![Communication](/src/assets/Kahuna/Day%203/images/main/image21.png)

### About Logic Level Converter
![Level Converter](/src/assets/Kahuna/Day%203/images/main/image33.png)

A logic level converter is used to safely connect devices that run at different voltage levels. It converts signals between **5V (Arduino Nano)** and **3.3V (ESP32-CAM)**, protecting the ESP32-CAM from high-voltage damage.

### Wiring Diagram
Temporarily detach the pins currently connected to pins 5V, GND, 2, and 3.

![Wiring Setup](/src/assets/Kahuna/Day%203/images/main/image1.png)

![Pin Layout](/src/assets/Kahuna/Day%203/images/main/image3.png)

![ESP Pins](/src/assets/Kahuna/Day%203/images/main/image10.png)

### Testing Communication
1. From **Programs/05_ESP_to_NANO**, open **ESP_CODE** and **NANO_CODE** in separate windows.
2. Connect both boards to your PC.
3. Select the correct board and port for each and upload the code.

[Download 05_ESP_to_NANO.zip](/src/assets/Kahuna/Day%203/05_ESP_to_NANO.zip)

![Board Selection 2](/src/assets/Kahuna/Day%203/images/main/image36.png)

![Upload Progress](/src/assets/Kahuna/Day%203/images/main/image26.png)

4. Open Serial Monitors for both and set baud rate to **9600**.
5. Type a message in the Nano's monitor; it should appear in the ESP32's monitor!

![Message Sent](/src/assets/Kahuna/Day%203/images/main/image28.png)

![Nano Received](/src/assets/Kahuna/Day%203/images/main/image15.png)

![ESP Received](/src/assets/Kahuna/Day%203/images/main/image13.png)`
          },
          {
            id: "nano-esp32-vlm-integration",
            title: "Nano-ESP32-VLM Integration",
            content: `# Nano-ESP32-VLM Integration

Engaging VLM with ESP32-CAM via Arduino NANO

![Full Integration](/src/assets/Kahuna/Day%203/images/main/image43.png)

### Setup
1. Connect PC to Wi-Fi: **kahuna1** (Password: **Kahuna123$**).
2. From **Programs/06_VLM_call_with_leveler**, open **ESP_CODE** and **NANO_CODE**.
3. Upload code to both boards.

[Download 06_VLM_call_with_leveler.zip](/src/assets/Kahuna/Day%203/06_VLM_call_with_leveler.zip)

![Integration Upload 1](/src/assets/Kahuna/Day%203/images/main/image40.png)

![Integration Upload 2](/src/assets/Kahuna/Day%203/images/main/image2.png)

4. Open Serial Monitors and set baud rate to **9600**.
5. Type **c** or **C** in the **NANO** serial monitor.

![Trigger Capture](/src/assets/Kahuna/Day%203/images/main/image18.png)

![Processing 1](/src/assets/Kahuna/Day%203/images/main/image37.png)

![Processing 2](/src/assets/Kahuna/Day%203/images/main/image29.png)

**How it works:**
* The capture command is sent from Nano to ESP32.
* ESP32 captures the image and sends it to the VLM server.
* ESP32 receives the AI response and sends it back to the Nano!

![Final Result](/src/assets/Kahuna/Day%203/images/main/image41.png)

**Congratulations!** You have successfully established communication between the Arduino and ESP32-CAM modules. Otto now has AI vision!

[Download All Day 3 Programs](/src/assets/Kahuna/Day%203/All%20Programs%20for%20Day%203.zip)`
          }
        ]
      }
    ]
  }
};

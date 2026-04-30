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

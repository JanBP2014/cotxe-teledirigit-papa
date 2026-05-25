radio.onReceivedString(function (receivedString) {
    I = Math.map(PlanetX_Basic.trimpot(PlanetX_Basic.AnalogRJPin.J2), 0, 1023, 0, -100)
    Y = 0 - I
    if (receivedString == "Forward") {
        neZha.setMotorSpeed(neZha.MotorList.M1, Y)
        neZha.setMotorSpeed(neZha.MotorList.M2, Y)
        basic.showString("F")
    }
    if (receivedString == "Back") {
        neZha.setMotorSpeed(neZha.MotorList.M1, I)
        neZha.setMotorSpeed(neZha.MotorList.M2, I)
        basic.showString("B")
    }
    if (receivedString == "Red") {
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J1, true)
    } else {
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J1, false)
    }
    if (receivedString == "Left") {
        neZha.setMotorSpeed(neZha.MotorList.M1, Y)
        neZha.setMotorSpeed(neZha.MotorList.M2, 0)
        basic.showString("L")
    }
    if (receivedString == "Right") {
        basic.showString("R")
        neZha.setMotorSpeed(neZha.MotorList.M1, 0)
        neZha.setMotorSpeed(neZha.MotorList.M2, Y)
    }
    if (receivedString == "Stop") {
        basic.showString("S")
        neZha.setMotorSpeed(neZha.MotorList.M1, 0)
        neZha.setMotorSpeed(neZha.MotorList.M2, 0)
    }
})
let Y = 0
let I = 0
basic.showIcon(IconNames.Heart)
radio.setGroup(1)
basic.forever(function () {
	
})
basic.forever(function () {
	
})

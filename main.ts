input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    radio.sendString("D")
})
input.onGesture(Gesture.TiltRight, function () {
    radio.sendString("R")
})
input.onButtonPressed(Button.A, function () {
    radio.sendString("A")
})
input.onGesture(Gesture.TiltLeft, function () {
    radio.sendString("L")
})
input.onGesture(Gesture.LogoUp, function () {
    radio.sendString("D")
})
input.onGesture(Gesture.LogoDown, function () {
    radio.sendString("D")
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString("C")
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("B")
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    radio.sendString("D")
})
radio.setGroup(1)
basic.forever(function () {
	
})

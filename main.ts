input.onButtonPressed(Button.A, function () {
    CORAZON += randint(60, 100)
    basic.showNumber(CORAZON)
    basic.pause(1500)
    if (CORAZON <= 70) {
        for (let index = 0; index < 8; index++) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . # # # .
                . . # . .
                . . . . .
                `)
            basic.pause(2000)
            basic.showIcon(IconNames.Heart)
        }
    } else {
        basic.showLeds(`
            . . . . .
            . # . # .
            . # # # .
            . . # . .
            . . . . .
            `)
        basic.pause(500)
    }
    CORAZON = 0
})
input.onGesture(Gesture.Shake, function () {
    PASOS += 1
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.temperature())
    if (input.temperature() > 25) {
        basic.showNumber(input.temperature())
        basic.showLeds(`
            . . . . .
            # . # . #
            . # # # .
            # # # # #
            # # # # #
            `)
    } else if (input.temperature() < 10) {
        basic.showNumber(input.temperature())
        basic.showLeds(`
            . . . . .
            . # # # .
            # # # # #
            # # # # #
            . . . . .
            `)
    } else if (input.temperature() == randint(11, 29)) {
        basic.showLeds(`
            . # . # .
            . # . # .
            # . . . #
            . # # # .
            . . . . .
            `)
    }
})
let CORAZON = 0
CORAZON = 0
let PASOS = 0
basic.forever(function () {
    if (input.compassHeading() == 0) {
        basic.showString("N")
    } else if (input.compassHeading() == 45) {
        basic.showString("NE")
    } else if (input.compassHeading() == 315) {
        basic.showString("NE")
    } else if (input.compassHeading() == 90) {
        basic.showString("E")
    } else if (input.compassHeading() == 270) {
        basic.showString("")
    } else if (input.compassHeading() == 180) {
        basic.showString("S")
    } else if (input.compassHeading() == 135) {
        basic.showString("SE")
    } else if (input.compassHeading() == 225) {
        basic.showString("SO")
    }
})
basic.forever(function () {
    basic.showNumber(PASOS)
})

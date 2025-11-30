input.onButtonPressed(Button.A, function () {
    basic.showString("Chahd")
})
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 5; index++) {
        basic.showNumber(9)
        basic.clearScreen()
        basic.pause(100)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showString("Badrani")
})
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
    	
    }
    if (input.buttonIsPressed(Button.B)) {
    	
    }
})

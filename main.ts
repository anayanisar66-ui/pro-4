let Num = 0
input.onGesture(Gesture.TiltLeft, function () {
    if (Num < 10) {
        Num += 1
        basic.showNumber(Num)
    } else {
        Num += 2
        basic.showNumber(Num)
        if (Num == 50) {
            Num += 1
            music.play(music.stringPlayable("C - E G D A C5 G ", 120), music.PlaybackMode.UntilDone)
        }
    }
})
input.onGesture(Gesture.TiltRight, function () {
    if (Num < 10) {
        Num += -2
        basic.showNumber(Num)
    } else {
        Num += -3
        basic.showNumber(Num)
        if (Num == 50) {
            Num += 1
            music.play(music.stringPlayable("C - E G D A C5 G ", 120), music.PlaybackMode.UntilDone)
        }
    }
})
basic.forever(function () {
	
})

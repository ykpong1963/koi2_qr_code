input.onButtonPressed(Button.A, function () {
    koi2.codeScanTypeSet(koi2.CodeTypes.Qrcode)
    basic.showString(koi2.codeScanResult())
})
koi2.koi2Init(SerialPin.P14, SerialPin.P15)
koi2.switchFunction(koi2.FullFunction.ScanCode, koi2.IOTSwitch.OFF)
basic.showIcon(IconNames.Heart)

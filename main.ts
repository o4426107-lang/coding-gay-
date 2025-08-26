basic.forever(function () {
    if (GigoSensor.Sensor(GigoSensor.SensorChannel.P1) == 0) {
        GigoMotor.motorControl2(GigoMotor.MotorChannel.E, GigoMotor.MotorShaftDirection.LOW, 95)
        GigoMotor.motorControl2(GigoMotor.MotorChannel.F, GigoMotor.MotorShaftDirection.HIGH, 100)
    } else {
        GigoMotor.motorStop1(GigoMotor.MotorChannel.E)
        GigoMotor.motorStop1(GigoMotor.MotorChannel.F)
    }
})

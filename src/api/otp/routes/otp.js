module.exports = {
    routes: [
        {
            method: "POST",
            path: "/otp/send",
            handler: "otp.sendOTP",
        },
        {
            method: "POST",
            path: "/otp/verify",
            handler: "otp.verifyOTP",
        },
    ],
};
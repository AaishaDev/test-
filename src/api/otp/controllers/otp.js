module.exports = {
    async sendOTP(ctx) {
        const { email } = ctx.request.body;
        if (!email) {
            return ctx.badRequest("Email is required");
        }

        const otp = strapi.service("api::otp.otp").generateOTP();
        const sent = await strapi.service("api::otp.otp").sendOTP(email, otp);

        if (sent) {
            return ctx.send({ message: "OTP sent successfully", otp });
        } else {
            return ctx.internalServerError("Failed to send OTP");
        }
    },

    async verifyOTP(ctx) {
        const { email, otp } = ctx.request.body;
        if (!email || !otp) {
            return ctx.badRequest("Email and OTP are required");
        }

        const isValid = await strapi.service("api::otp.otp").validateOTP(email, otp);
        if (isValid) {
            return ctx.send({ message: "OTP verified successfully" });
        } else {
            return ctx.badRequest("Invalid OTP");
        }
    },
};
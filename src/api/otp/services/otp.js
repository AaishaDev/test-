const otpGenerator = require("otp-generator");
const NodeCache = require("node-cache");
const otpCache = new NodeCache({ stdTTL: 300 }); // OTP expires in 5 minutes

module.exports = ({ strapi }) => ({
    generateOTP() {
        return otpGenerator.generate(6, {
            digits: true,
            lowerCaseAlphabets: false,
            upperCaseAlphabets: false,
            specialChars: false,
        });
    },

    async sendOTP(email, otp) {
        try {
            await strapi.plugins["email"].services.email.send({
                to: email,
                from: strapi.config.get("plugin::email.settings.defaultFrom"),
                subject: "Your OTP Code",
                text: `Your OTP code is: ${otp}`,
                html: `<p>Your OTP code is: <strong>${otp}</strong></p>`,
            });
            otpCache.set(email, otp); // Store OTP in cache
            return true;
        } catch (error) {
            console.error("Error sending OTP:", error);
            return false;
        }
    },

    async validateOTP(email, userOTP) {
        const storedOTP = otpCache.get(email);
        return storedOTP === userOTP;
    },
});
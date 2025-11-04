import emailjs from "@emailjs/browser";

export const sendEmail = async (form) => {
    try {
        const serviceID = "service_c3lccph";
        const templateID = "template_twi29rc";
        const publicKey = "S9LWEc4KTqYJ4T6FW";

        console.log("Sending with:", { serviceID, templateID, publicKey });

        await emailjs.sendForm(serviceID, templateID, form, publicKey);
        console.log("✅ Email sent successfully!");
        return true;
    } catch (err) {
        console.error("❌ EmailJS Error:", err);
        return false;
    }
};
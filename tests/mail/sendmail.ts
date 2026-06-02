import nodemailer from "nodemailer";

export async function mailSend(content: String) {

    const transporter = nodemailer.createTransport({
        service: "zohomail",
        host: "smtp.zoho.in",
        auth: {
            user: "nibeditadan@zohomail.in", // your email
            pass: "FlyingMachine12!" // the app password you generated, paste without spaces
        },
        secure: true,
        port: 465
    });
    (async () => {
        await transporter.sendMail({
            from: "nibeditadan@zohomail.in", // your email
            to: "nibeditadan@zohomail.in", // the email address you want to send an email to
            subject: "Mail Header Test", // The title or subject of the email
            text: content.toString(),// I like sending my email as html, you can send \
            // emails as html or as plain text
        });

        console.log("Email sent");
    })();
}
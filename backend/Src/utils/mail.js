import nodemailer from "nodemailer";


export const SendMail = async (email, subject, template) => {
    try{
        if (!process.env.SENDER_EMAIL || !process.env.SENDER_PASSWORD) {
            throw new Error("SMTP credentials are not configured");
        }

        const config = nodemailer.createTransport({
            service :"gmail",
            auth :{
                user : process.env.SENDER_EMAIL,
                pass : process.env.SENDER_PASSWORD,
            }
        });

        const options ={
            from :process.env.SENDER_EMAIL,
            to :email,
            subject :subject,
            html :template
        }

        await config.sendMail(options);
        return true;

    }catch(err){
        console.error("MAIL ERROR:", err.message);
        return false;
    }
}
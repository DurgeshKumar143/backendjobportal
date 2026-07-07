import { transforter } from "../config/email.js";


export const SendEmail=async({to,subject,html})=>{
    await transforter.sendMail({
   from: `"Job Portal" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,

    })
}
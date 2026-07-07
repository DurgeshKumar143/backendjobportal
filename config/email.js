import nodemail from "nodemailer"


export const transforter=nodemail.createTransport({

    host:process.env.EMAIL_HOST,
    port:process.env.EMAIL_PORT,
    secure: false,
     auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },



})
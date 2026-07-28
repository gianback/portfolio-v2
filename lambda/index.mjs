import {Resend } from "resend"


export const handler = async (event) => {
    
    if(event.httpMethod === "OPTIONS"){
        return {
            statusCode: 200,
            headers:{
                'Access-Control-Allow-Origin': 'https://gianback.dev',
                'Access-Control-Allow-Methods': 'POST,OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type',
            },
            body: JSON.stringify({message: "ok"})
        }
    }


    const {full_name, email, message} = JSON.parse(event.body)

    const resend = new Resend(process.env.RESEND_API_KEY)

    const {error} = await resend.emails.send({
        from: "contact@gianback.dev",
        to: "gianfraback@gmail.com",
        subject: "Contact Form Portfolio",
        text: `
        ${full_name}
        ${email}
        ${message}
        `
    })

    if(error){
        return {
            statusCode: 500,
            headers:{
                'Access-Control-Allow-Origin': 'https://gianback.dev',
            },
            body: JSON.stringify({error,ok:false})
        }
    }


    return {
        statusCode: 200,
        headers: { 'Access-Control-Allow-Origin': 'https://gianback.dev' },
        body: JSON.stringify({ ok: true }),
    }

}
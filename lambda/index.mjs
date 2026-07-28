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


    let parsed;
    try {
        parsed = JSON.parse(event.body)
    } catch {
        return {
            statusCode: 400,
            headers: { 'Access-Control-Allow-Origin': 'https://gianback.dev' },
            body: JSON.stringify({ error: "Invalid JSON", ok: false })
        }
    }

    const {full_name, email, message, "cf-turnstile-response": turnstileToken} = parsed

    if (!turnstileToken) {
        return {
            statusCode: 400,
            headers: { 'Access-Control-Allow-Origin': 'https://gianback.dev' },
            body: JSON.stringify({ error: "Missing Turnstile token", ok: false })
        }
    }

    const verifyUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
    const verifyRes = await fetch(verifyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            secret: process.env.TURNSTILE_SECRET_KEY,
            response: turnstileToken,
        })
    })

    if (!verifyRes.ok) {
        return {
            statusCode: 502,
            headers: { 'Access-Control-Allow-Origin': 'https://gianback.dev' },
            body: JSON.stringify({ error: "Turnstile verify unreachable", ok: false })
        }
    }

    const verifyData = await verifyRes.json()
    if (!verifyData.success) {
        return {
            statusCode: 403,
            headers: { 'Access-Control-Allow-Origin': 'https://gianback.dev' },
            body: JSON.stringify({ error: "Turnstile verification failed", ok: false })
        }
    }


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
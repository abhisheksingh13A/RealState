import * as config from "../config.js";

export const emailTemplate = () =>{
    return {
        
            Source: config.EMAIL_FROM,
            Destination:{
                ToAddresses:["abhisheksingh1@gmail.com"],
            },
            message:{
                Body:{
                    Html:{
                        Charset:"UTF-8",
                        Data:`
                        <html>
                        <h1>
                        Welcome to Realstate.
                        </h1>
                        <p>Please click the link below.</p>
                        <a href="${config.CLIENT_URL}/auth/account-activate/${token}">Active My Account</a>
                        </html>
                        `
                    }
                }
            },
            subject:{
                Charset:"UTF-8",
                Data:"Welcome to realstate"
            }
        }
    }

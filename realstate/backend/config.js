import SES from "aws-sdk/clients/ses.js";

export const DATABASE = 'mongodb://localhost:27017/realstate';
//VAaOY1NNrRfp7U4n

export const AWS_ACCESS_KEY_ID = "";
export const AWS_SECRET_ACCESS_KEY ="";

export const EMAIL_FROM = "";

const awsConfig = {
    accessKeyId:AWS_ACCESS_KEY_ID,
    secretAccessKey:AWS_SECRET_ACCESS_KEY,
    region:"us-east-1",
    apiVersion:"2010-12-01",
}
export const AWSSES = new SES(awsConfig);

export const JWT_SECRET = "SW327Y3WYG23U2U3G4433";
export const CLIENT_URL = "http://localhost:3000"


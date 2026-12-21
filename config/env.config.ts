import * as dotenv from "dotenv";
import * as path from "path";

const envName = process.env.ENV || 'dev';

//load env file from project root
dotenv.config({
    path: path.resolve(process.cwd(), `env.${envName}`),
})

export interface EnvironmentConfig {
    env: string;
    baseURL: string;
    retries: number;
}

export const  config : EnvironmentConfig = {
    env : envName,
    baseURL : process.env.BASE_URL || 'https://www.camposcoffee.com/',
    retries : Number(process.env.retries ?? 0)
}
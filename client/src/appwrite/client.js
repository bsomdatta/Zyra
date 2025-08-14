
import { Client, Account, Databases } from "appwrite";

const client = new Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1") // Your Appwrite endpoint
    .setProject("6898e3b000381aef24fd"); // Your Appwrite project ID

export const account = new Account(client);
export const databases = new Databases(client);


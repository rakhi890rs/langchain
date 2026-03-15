import { config } from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

config(); 

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: process.env.GOOGLE_API_KEY
});

model.invoke("who are you")
     .then(response => { 
         console.log(response.content); 
     })
     .catch(console.error);
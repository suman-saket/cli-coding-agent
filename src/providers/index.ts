import { Provider } from "../types.ts";
import { createOpenAICompat } from "./openai-compat.ts";

const providers:Record<string, ()=>Provider>={
    "groq":()=>createOpenAICompat("groq", "https://api.groq.com/openai/v1",process.env.GROQ_API_KEY!,"qwen/qwen3.8-27b")
}

export function getProvider(name:string):Provider {
    const create = providers[name];
    if(!create){
        throw new Error('kuchh to grbar h at index.ts')
    }
    return create();
}
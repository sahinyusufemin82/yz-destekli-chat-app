import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def chatgpt_cevap(soru: str) -> str:
    try:
        r = client.responses.create(
            model="gpt-4o-mini",
            input=soru
        )
        print("RAW RESPONSE:", r)
        return "AI çağrısı yapıldı, terminale bak"
    except Exception as e:
        print("OPENAI ÇÖKTÜ:", e)
        return "AI tarafında hata var (terminale bak)"

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from ai_bot import chatgpt_cevap

app = FastAPI()

class Soru(BaseModel):
    text: str

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.post("/chat")
def chat(soru: Soru):
    return {"cevap": chatgpt_cevap(soru.text)}

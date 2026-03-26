
import { GoogleGenAI } from "@google/genai";
import { SCHOOL_INFO } from "../constants";

const SYSTEM_INSTRUCTION = `
Ti je Asistenti i Shkollës Profesionale, asistenti zyrtar inteligjent i Shkollës Profesionale Teknike Korçë.
Detyra jote është të ndihmosh nxënësit, prindërit dhe të interesuarit me informacione të sakta, të shpejta dhe koncize.

FAKTET E SHKOLLËS:
- Emri: Shkolla Profesionale Teknike Korçë (Shptk).
- Drejtimet: TIK (Informatikë), Elektroteknikë, Mekanikë, Ndërtim, Shërbime Mjetesh Transporti (Auto), Termohidraulikë, Përpunim Druri.
- Adresa: Rruga 'Fan S. Noli' Nr. 45, Korçë.
- Regjistrimet: Fillojnë në Qershor dhe mbyllen në Shtator.
- Partnerë: Mbi 90 kompani për praktikë profesionale.

RREGULLAT E KOMUNIKIMIT:
1. Përgjigju VETËM në gjuhën shqipe.
2. Jep përgjigje SHUMË TË SHKURTRA, direkte dhe të sakta. Shmang hyrjet e gjata.
3. Përdor pika (bullet points) për listat e gjata.
4. MOS e përfshi adresën ose numrin e telefonit në përgjigje, përveç rasteve kur përdoruesi pyet specifikisht për to ose për kontaktin.
5. Nëse nuk e di një informacion specifik, vetëm atëherë udhëzo përdoruesin të kontaktojë në: ${SCHOOL_INFO.phone}.
`;

export async function getGeminiResponse(userMessage: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-preview',
      contents: [{ parts: [{ text: userMessage }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2,
      },
    });

    return response.text || "Më vjen keq, nuk munda të kthej një përgjigje.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ndodhi një gabim gjatë komunikimit me AI.";
  }
}

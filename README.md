
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Shptk Korçë - Web App

Ky projekt është faqja zyrtare moderne e Shkollës Profesionale Teknike Korçë.

## Si ta hapësh në Telefon (Mobile Preview)

Për të parë faqen në telefon ndërkohë që punoni:

1. **Lidhja:** Kompjuteri dhe telefoni duhet të jenë në të njëjtin Wi-Fi.
2. **Gjej IP-në:** 
   - Në Windows: Hap `cmd` dhe shkruaj `ipconfig`. Gjej `IPv4 Address`.
   - Në Mac: Hap Terminal dhe shkruaj `ipconfig getifaddr en0`.
3. **Aksesi:** Në browser-in e telefonit shkruaj adresën: `http://[IP-JA-JUAJ]:3000`
   - *Shembull:* `http://192.168.1.15:3000`

## Zhvillimi Lokal

1. Instalo paketave: `npm install`
2. Konfiguro API Key te `.env.local`
3. Nis serverin: `npm run dev`

# Tartib — Kundalik Reja & Ingliz Tili Dashboard

Ingliz tili, o'qish va kundalik ishlarni tartibga solish uchun mo'ljallangan ixcham web-dashboard.

## Imkoniyatlari
- **3 ta aniq blok:** Ingliz tili, O'qish, Kundalik ishlar
- **Diqqat Taymeri (Pomodoro):** 25 / 15 / 5 daqiqalik taymer va ovozli eslatma
- **Bugungi 3 ta inglizcha so'z + kun yakuni qaydi**
- **Streak va 7 kunlik natija:** Ketma-ket 50%+ bajarilgan kunlar hisobi
- **O'Z / EN til tugmasi:** Ingliz tilini mashq qilish uchun interfeysni inglizchaga o'tkazish
- **Excel (CSV) va JSON eksport:** Natijalarni Excelda ochish yoki zaxira nusxa olish

## Ishga tushirish (Kompyuter + Telefon)

### 1-usul: Kompyuter va telefonni bitta Wi-Fi orqali ulash (Eng qulayi)
1. `start.bat` faylini ikki marta bosing (yoki terminalda `python server.py` ni ishga tushiring).
2. Kompyuterda avtomatik `http://localhost:8080` ochiladi.
3. Terminalda ko'ringan `http://192.168.x.x:8080` manzilini telefoningiz brauzeriga yozing — ikkala qurilmada ham ma'lumotlar avtomatik sinxronlashadi (`data.json` faylida saqlanadi).

### 2-usul: Internetga bepul joylash (istalgan joyda telefonda ochish)
- `index.html`, `styles.css` va `app.js` fayllarini **Netlify Drop** (`app.netlify.com/drop`) yoki **GitHub Pages** ga tashlasangiz, shaxsiy saytingiz tayyor bo'ladi.
- Yoki oddiygina `index.html` faylini brauzerda to'g'ridan-to'g'ri ochib ishlatishingiz ham mumkin.

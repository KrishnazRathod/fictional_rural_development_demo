# सूर्यपुरा ग्राम विकास पोर्टल

Fictional rural development demo — React + Vite

## चलाएं

```bash
npm install
npm run dev
```

## डेमो में क्या है

- **Hero Banner** — विकास राजदूत अनिल सिंह जी के साथ भावनात्मक हीरो सेक्शन
- **5 Focus Areas** — शिक्षा, किसान, सड़क, पंचायत, डिजिटल पहचान
- **3 Social Media Posts** — Instagram, Facebook, X
- **Mobile View** — फोन मॉकअप में मोबाइल UI
- **Design Note** — डिज़ाइन विचार और कारण

## PWA (मोबाइल ऐप इंस्टॉल)

यह प्रोजेक्ट Progressive Web App के रूप में काम करता है:

- **manifest** — होम स्क्रीन पर ऐप के रूप में जोड़ने के लिए
- **service worker** — ऑफ़लाइन कैशिंग और तेज़ लोड
- **इंस्टॉल पॉपअप** — पेज खुलते ही नीचे से इंस्टॉल बैनर
- **हेडर बटन** — `📲 ऐप इंस्टॉल` बटन हमेशा दिखता है जब ऐप installable हो

### टेस्ट करें

```bash
npm run build
npm run preview
```

`localhost` पर Chrome/Edge में address bar में install icon या पॉपअप दिखेगा। iOS Safari में शेयर → होम स्क्रीन में जोड़ें निर्देश दिखते हैं।

## Tech

- React 18
- Vite 6
- vite-plugin-pwa
- Plain CSS (no extra dependencies)

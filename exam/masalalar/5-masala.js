// 4 ta masala uchun sharh yozasiz. Har bir qator kod uchun izoh yozasiz. Bu narsa kodni siz yozganizi bilish uchun muhim. Agar menda zarracha siz gptdan foydalanganiz haqida shubha tug'ilsa live coding qildiraman. O'shanda kodni yozib bera olmasangiz so'zsiz imtihondan yiqilasiz. Shuning uchun gptdan foydalanmang. Sizga yordam berishi mumkin bo'lgan eng katta narsa bu sizning miyyangiz.

// -------------------
// Misol:

// -------------------
// ---- 1-masala: ----
// -------------------

// 1-qator: task nomli Decloration funksiya ochdik va parametriga array'ni berib yubordik.
// 2-qator: newArr nomli yangi arrayga parametrdan kelgan array ichidagi, jinsi "female" va bahosi "A" bo'lgan userlarni filterlab saqlab ketyabmiz.
// 3-qator: newArr'ni forEach bilan aylanib chiqib, filterlangan ayollarning age'siga 3 ni qo'shib qo'ymoqdamiz.
// 4-qator: newArr'ni so'rtlayabmiz (Alifbo tartibida).
// 5-qator: Agar a(ism) < b(ism) true a'ni oldinga yoz deyabmiz.
// 6-qator: Agar a(ism) > b(ism) false b'ni oldinga yoz deyabmiz.
// 7-qator: (Else) bo'lmasa 0 qaytar deyabmiz.
// 8-qator: Funksiyadan newArr'ni return orqali olyabmiz 
// 9-qator: return qilganimiz uchun, funksiyani chaqirishni result nomli o'zgaruvchiga saqlab olyabmiz.
// 10-qator: Console'ga resultni chiqaryabmiz


// -------------------
// ---- 2-masala: ----
// -------------------


// 1-qator: task nomli decloration funksiya ochib, parametriga array'ni berib yubordik. 
// 2-qator: onlyWomen nomli yangi arrayga parametrdan kelgan array ichidagi jinsi "female"ga teng bo'lgan userlarni filter orqali saqlab olyabmiz
// 3-qator: onlyWomen'ni so'rtlayabmiz. (Alifbo tartibida)
// 4-qator: Agar a(ism) < b(ism) true a'ni oldinga yoz deyabmiz.
// 5-qator: Agar a(ism) > b(ism) false b'ni oldinga yoz deyabmiz.
// 6-qator: (Else) bo'lmasa 0 qaytar deyabmiz.
// 7-qator: yoshlar o'rtasidagi farqni topib, saqlab olish uchun "result" nomli o'zgaruvchi ochib olyabmiz.
// 8-qator: Agar onlyWomen'ning 0-indeksdagi elementi name'ining uzunligi, onlyWomen'ning -1 indeksidagi elementga teng bo'lsa shartni bajar, demoqdamiz.
// 9-qator: Shart qanoatlantirilsa, resultga onlyWomen'ning 0chi va -1chi elementlari name'ining uzunliklari orasidagi farqni tenglab olyabmiz.
// 10-qator: Aks holda, resultga onlyWomen'ning -1 indeksdagi va 0-indekslari elementlari name'ining uzunlikari orasidagi farqni tenglab olyabmiz.
// 11-qator: returnga resultni berib yuboryabmiz. (Ya'ni farqlarni berib yuboryabmiz)
// 12-qator: return bilan qiymat qaytarganimiz uchun funksiyani chaqirishni result nomi o'zgaruvchiga tenglab qo'ydik 
// 13-qator: Console'ga result'ni chiqarammiz.


// -------------------
// ---- 2-masala: ----
// -------------------

// 1-qator: task nomli decloration funksiya ochib, parametriga array, id, obj'ni berib yubordik. 
// 2-qator: index nomli o'zgaruvchiga, array ichidagi id'si tashqaridan kelgan id'ga teng bo'lgan objectning indeksini findINdex() orqali saqlab oldik.
// 3-qator: Agar index -1ga teng bo'lmasa ishlasin deb shart qo'ydik, agar array ichidan biz so'ragan object topilmasa avtomatik -1 qaytaradi.
// 4-qator: Agar ishlasa, arrayning[index]'inchisini = obj ga almashtirib qo'yyambiz.
// 5-qator: newArr nomli yangi array'ga, arrayni map orqali aylanib chiqib objectlarni qo'shib olyabmiz.
// 6-qator: return orqali yangi newArr'ni qaytarib qo'ymoqdamiz
// 7-qator: result nomli o'zgaruvchiga task funksiyani chaqirib tenglab qo'yyabmiz, funksiyaga parametr sifatida array, id, obj berib yuboryabmiz. 
// 8-qator: Consolega 
// 9-qator: 

function task(array, id, obj) {
  let index = array.findIndex(user => user.id === id);

  if (index !== -1) {
    array[index] = obj;
  } 

  let newArr = array.map((user) => {
    return user
  })

  return newArr
}

const result = task(students, 10, { name: "salom" });

console.log(result);

// -------------------
// ---- 2-masala: ----
// -------------------

// 1-qator: task nomli Decloration funksiya ochdik va parametriga array'ni berib yubordik.
// 2-qator: bigWomanAge nomli yangi array'ga array ichidagi genderi == "female"ga teng bo'lganlarni saqlab oldik 
// 3-qator: bigMenAge nomli yangi array'ga array ichidagi genderi == "male"ga teng bo'lganlarni saqlab oldik
// 4-qator: wAge nomli o'zgaruvchi ochib 0ga tenglab oldik. (Ayollarning yoshini eng kattasini topish uchun)
// 5-qator: mAge nomli o'zgaruvchi ochib 120ga tenglab oldik. (Erkaklarning yoshini eng kattasini topish uchun)
// 6-qator: bigWomanAge'ni forEach bilan aylanib chiqdik
// 7-qator: Agar fAge.age katta bo'lsa wAge dan, wAge'ga fAge.age'sini tenglab qo'ydik
// 8-qator: bigMenAge'ni forEach bilan aylanib chiqdik
// 9-qator: Agar menAge.age katta bo'lsa mAge dan, mAge'ga menAge.age'sini tenglab qo'ydik
// 10-qator: returnga wAge ni mAge'da ayrib chiqarib qo'yamiz
// 11-qator: result nomli o'zgaruvchiga task nomli funksiyamizni tenglab, parametriga students nomli arrayni berdik
// 12-qator: Console'ga result'ni chiqarib qo'ydik.
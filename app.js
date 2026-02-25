let sonlar = [10, 20, 30, 40, 50];
let yigindi = 0;

console.log("Sonlar ro‘yxati:");

for (let i = 0; i < sonlar.length; i++) {
  console.log("Son:", sonlar[i]);
  yigindi += sonlar[i];
}

let orta = yigindi / sonlar.length;

console.log("Yig‘indi:", yigindi);
console.log("O‘rtacha:", orta);
console.log("Hisoblash tugadi!");
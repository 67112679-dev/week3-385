// 1. หาผลรวมของเลขคู่ตั้งแต่ 2-50
let sumEven = 0;
for (let i = 2; i <= 50; i += 2) {
    sumEven += i;
}

// 2. หาผลคูณของเลขคี่ตั้งแต่ 1-10
let productOdd = 1;
for (let i = 1; i <= 10; i += 2) {
    productOdd *= i;
}

// แสดงผลลัพธ์
console.log(`ผลรวมเลขคู่ 2-50 = ${sumEven}`);
console.log(`ผลคูณเลขคี่ 1-10 = ${productOdd}`);
function calculateBMI(weight, height) {
    // 1. คำนวณค่า BMI
    let bmiValue = weight / (height * height);
    
    // 2. ปัดเศษทศนิยม 2 ตำแหน่ง (ได้ออกมาเป็น String ตามโจทย์)
    let bmiFixed = bmiValue.toFixed(2);
    
    // 3. เช็คหมวดหมู่ (Category)
    let category = "";
    if (bmiValue < 18.5) {
        category = "ผอม";
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
        category = "ปกติ";
    } else if (bmiValue >= 25 && bmiValue < 30) {
        category = "อ้วน";
    } else {
        category = "อ้วนมาก";
    }

    // 4. คืนค่ากลับเป็น Object
    return {
        bmi: bmiFixed,
        category: category
    };
}

// --- ทดสอบการใช้งานตามตัวอย่างในโจทย์ ---
console.log(calculateBMI(70, 1.75)); 
// ผลลัพธ์: { bmi: '22.86', category: 'ปกติ' }

console.log(calculateBMI(50, 1.60)); 
// ผลลัพธ์: { bmi: '19.53', category: 'ปกติ' }

console.log(calculateBMI(90, 1.70)); 
// ผลลัพธ์: { bmi: '31.14', category: 'อ้วนมาก' }
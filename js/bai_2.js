// Bài Tập 2

/* Tính giá trị trung bình

- Đầu vào: nhập từ bàn phím từ 5 số: a, b, c, d, e. 
- Xử lý: 
    + Lấy 5 số đã nhập cộng lại: a + b + c + d + e
    + Tổng của 5 số (sum__5) chia cho 5: sum__5 / 5
- Đầu ra: Hiển thị kết quả của trung bình cộng (average_bt2)

*/

let btn__bt2 = document.getElementById("btn__bt2");
btn__bt2.onclick = function () {
    let number__a = document.getElementById("number__a").value;
    let number__b = document.getElementById("number__b").value;
    let number__c = document.getElementById("number__c").value;
    let number__d = document.getElementById("number__d").value;
    let number__e = document.getElementById("number__e").value;

    number__a = Number(number__a);
    number__b = Number(number__b);
    number__c = Number(number__c);
    number__d = Number(number__d);
    number__e = Number(number__e);

    let sum__5 = number__a + number__b + number__c + number__d + number__e;
    let average_bt2 = sum__5 / 5;

    console.log("Trung bình cộng của 5 số vừa nhập là:" + average_bt2);
    let result__bt2 = document.getElementById("result__bt2");
    result__bt2.innerHTML = `Trung bình cộng của 5 số vừa nhập là: ${average_bt2}`;
}
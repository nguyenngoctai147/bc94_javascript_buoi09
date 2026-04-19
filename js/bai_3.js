// Bài Tập 3

/* Đổi tiền tệ USD sang VND

- Đầu vào: nhập từ bàn phím với số tiền USD: currency__usd. 
- Xử lý: số tiền usd dollar đã nhập x với giá trị 1 dollar bằng 23.500 vnd
- Đầu ra: Hiển thị kết quả của số tiền USD đã đổi sang tiền VND

*/

let btn__bt3 = document.getElementById("btn__bt3");
btn__bt3.onclick = function () {
    let currency__usd = document.getElementById("currency__usd").value;

    currency__usd = Number(currency__usd);
    let change_currency = currency__usd * 23500;

    console.log("Số tiền đổi sang VND: " + change_currency);
    let result__bt3 = document.getElementById("result__bt3");
    result__bt3.innerHTML = `Số tiền được đổi sang VND: ${change_currency}`;
}
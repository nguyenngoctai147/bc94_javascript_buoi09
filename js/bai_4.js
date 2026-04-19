// Bài Tập 4    

// Bài Tập 4

/* Tính chu vi và diện tính của 1 hình chữ nhật

- Đầu vào: nhập từ bàn phím với 2 giá trị: chiều dài (txt__lenght) và chiều rộng (txt__width)
- Xử lý: 
    + Tính Chu Vi của hình chữ nhật : chu__vi = (txt__lenght + txt__width) * 2
    + Tính diện tích của hình chữ nhật: dien__tich = txt__lenght * txt__width
- Đầu ra: Hiển thị kết quả:
    + Giá trị chu vi: chu__vi
    + Giá trị diện tích: dien__tich

*/

let btn__bt4 = document.getElementById("btn__bt4");
btn__bt4.onclick = function () {
    let txt__lenght = document.getElementById("txt__lenght").value;
    let txt__width = document.getElementById("txt__width").value;

    txt__lenght = Number(txt__lenght);
    txt__width = Number(txt__width);

    let chu__vi = (txt__lenght + txt__width) * 2;
    let dien_tich = txt__lenght * txt__width;

    console.log("Chu vi là: " + chu__vi);
    console.log("Diện tích là: " + dien_tich);

    let result__bt4 = document.getElementById("result__bt4");
    result__bt4.innerHTML = `Chu vi HCN là: ${chu__vi} <br />Diện tích HCN là: ${dien_tich}`;
}

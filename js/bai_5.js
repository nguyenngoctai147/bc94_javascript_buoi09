// Bài Tập 5

/* Tính tổng 2 ký số

- Đầu vào:
    + Người dùng nhập vào 1 số có 2 chữ số (so)

- Xử lý:
    Tách số thành:
    Hàng chục: Chia 10 để bỏ số cuối dùng Math.floor() để lấy phần nguyên
    Hàng đơn vị: % 10 sẽ lấy phần dư

    + Bước 1: Lấy hàng đơn vị
        don__vi = so % 10
    + Bước 2: Lấy hàng chục
        hang__chuc = Math.floor(so / 10)
    + Bước 3: Tính tổng
        tong__kyso = don__vi + hang__chuc

- Đầu ra:
    + In ra tổng của 2 ký số (tong__kyso)

*/

let btn__bt5 = document.getElementById("btn__bt5");
btn__bt5.onclick = function () {
  let so = document.getElementById("txt__so").value;

  so = Number(so);

  let don__vi = so % 10;
  let hang__chuc = Math.floor(so / 10);

  let tong__kyso = don__vi + hang__chuc;

  console.log("Tổng 2 ký số là:", tong__kyso);
  let result__bt5 = document.getElementById("result__bt5");
  result__bt5.innerHTML = `Tổng 2 ký số là: ${tong__kyso}`;
};

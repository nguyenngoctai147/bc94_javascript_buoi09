// Bài Tập 1

/* Tính tiền lương nhân viên làm việc theo ngày trong 1 tháng

- Đầu vào: nhập từ bàn phím số ngày làm việc với biến (day)
- Xử lý: lấy số ngày làm việc x với 1 ngày lương bằng 100.000VND. Ta có: day x 100000
- Đầu ra: Hiển thị tiền Lương của nhân viên đó. biến (salary)

*/

let btn_bt1 = document.getElementById("btn__bt1");
btn_bt1.onclick = function () {
    let day = document.getElementById("day").value
    
    day = Number(day);
    let salary = day * 100000;

    console.log(salary);
    let result__bt1 = document.getElementById("result__bt1");
    result__bt1.innerHTML = `Lương của nhân viên có ${day} ngày làm việc là: ${salary}`
}
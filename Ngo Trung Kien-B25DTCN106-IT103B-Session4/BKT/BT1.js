let n = Number(prompt("Nhập số nguyên n"));
if (n % 2 == 0) {
  console.log("Số N là số chẵn");
} else {
  console.log("Số N là số lẻ");
}
if (n > 0) {
  for (let i = 1; i <= n; i++) {
    console.log(`${i}`);
  }
} else {
  console.log("Giá trị n không hợp lệ để tạo dãy số");
}

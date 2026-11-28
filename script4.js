function traCuuGia() {
  const tenQua = document.getElementById("tenQua").value.trim().toLowerCase();
  const hienThi = document.getElementById("ketQua");
  let gia = "";
  switch (tenQua) {
    case "ổi":
      gia = "20.000 VNĐ/kg";
      break;
    case "dưa hấu":
      gia = "20.000 VNĐ/kg";
      break;
    case "táo":
      gia = "30.000 VNĐ/kg";
      break;
    case "xoài":
      gia = "30.000 VNĐ/kg";
      break;
    case "cam":
      gia = "40.000 VNĐ/kg";
      break;
    case "chôm chôm":
      gia = "40.000 VNĐ/kg";
      break;
    case "măng cụt":
      gia = "50.000 VNĐ/kg";
      break;
    default:
      hienThi.innerText = "Không tìm thấy loại quả này trong danh sách!";
      hienThi.style.color = "red";
      return;
  }
  hienThi.innerText = `Giá của ${tenQua} là: ${gia}`;
  hienThi.style.color = "green";
}

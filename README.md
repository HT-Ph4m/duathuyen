# Đua thuyền

Mini game đua thuyền để bốc thăm ngẫu nhiên. Mỗi người chơi là một thuyền, ai về nhất là người thắng. Kết quả hoàn toàn ngẫu nhiên, ai cũng có cơ hội thắng ngang nhau.

**Chơi online:** https://ht-ph4m.github.io/duathuyen/

## Cách chạy

### Cách 1: mở trực tiếp (đơn giản nhất)

1. Mở thư mục dự án.
2. Nhấp đúp vào file `index.html`. Game sẽ mở trong trình duyệt.

Không cần cài đặt gì thêm, không cần mạng Internet.

### Cách 2: chạy bằng máy chủ nội bộ (để mở trên điện thoại cùng mạng Wi-Fi)

Máy cần cài sẵn [Node.js](https://nodejs.org) hoặc Python. Mở cửa sổ lệnh ngay trong thư mục dự án và chạy **một** trong hai lệnh sau:

```bash
npx serve .
```

```bash
python -m http.server 8000
```

Sau đó mở trình duyệt:

- Trên máy tính: vào địa chỉ mà lệnh hiện ra, ví dụ `http://localhost:3000` (với `npx serve`) hoặc `http://localhost:8000` (với Python).
- Trên điện thoại cùng mạng Wi-Fi: thay `localhost` bằng địa chỉ IP của máy tính, ví dụ `http://192.168.1.10:8000`. Xem IP bằng lệnh `ipconfig` (Windows).

Bấm `Ctrl + C` trong cửa sổ lệnh để tắt máy chủ.

## Cách chơi

1. **Nhập danh sách người chơi**, mỗi dòng một tên (từ 2 đến 50 người).
   - **Tên ngẫu nhiên**: tự tạo danh sách tên mẫu.
   - **Xáo trộn**: đảo thứ tự danh sách.
   - **Bỏ tên trùng**: chỉ hiện ra khi có tên bị trùng.
2. **Chọn thời gian đua**: 15, 25, 40 hoặc 60 giây.
3. Bấm **Vào đường đua**, rồi bấm **Xuất phát!**
4. Khi đang đua:
   - Bấm ⏸ để tạm dừng. Game tự tạm dừng khi bạn chuyển sang tab khác.
   - Bấm 🔊 để tắt hoặc bật âm thanh.
5. Khi có người về đích, **bảng xếp hạng** hiện ra:
   - **Đua lại**: đua tiếp với những người còn được tick.
   - **Loại người thắng**: bỏ tick người về nhất, tiện cho việc bốc nhiều giải liên tiếp.
   - Bỏ tick ô bên cạnh tên để loại người đó khỏi vòng sau.
   - **Sao chép**: chép bảng kết quả để dán vào Zalo, Messenger…
   - **Về sảnh**: quay lại màn hình nhập tên.

Danh sách tên, thời gian đua và chế độ tắt tiếng được lưu lại cho lần mở sau.

## Kiểm tra tính công bằng

Nếu máy có Node.js, chạy lệnh:

```bash
node check.mjs
```

Lệnh này cho đua thử 20.000 trận và kiểm tra:

- người thắng luôn về đích đầu tiên;
- thuyền không bao giờ chạy lùi;
- mỗi người có tỉ lệ thắng ngang nhau.

Nếu mọi thứ đúng, màn hình hiện `ok` kèm số trận thắng của từng người, ví dụ `ok [ 6666, 6653, 6681 ]`.

## Các file trong dự án

| File | Nội dung |
| --- | --- |
| `index.html` | Giao diện, hình vẽ đường đua, âm thanh, khán giả |
| `race.js` | Thuật toán bốc người thắng và tạo đường chạy cho từng thuyền |
| `check.mjs` | Lệnh kiểm tra tính công bằng |
| `assets/` | Nhạc nền và âm thanh (nguồn và giấy phép xem trong `CREDITS.md`) |
| `assets/img/` | Hình khán giả, người chèo thuyền và cảnh bờ sông |
| `CREDITS.md` | Ghi công tác giả các file âm thanh |

## Thay âm thanh

Muốn dùng âm thanh khác, chỉ cần thay file trong `assets/` bằng file mp3 **cùng tên**:

| File | Phát khi nào |
| --- | --- |
| `music.mp3` | Nhạc nền, lặp lại liên tục (phát nhanh hơn một chút khi đang đua) |
| `cheer-start.mp3` | Khán giả reo lúc xuất phát |
| `cheer-win.mp3` | Khán giả reo khi có người về nhất |
| `win.mp3` | Nhạc chiến thắng |
| `click.mp3` | Tiếng bấm nút |

Nếu thiếu file nào, game tự dùng âm thanh tạo bằng code thay thế. Nhớ cập nhật `CREDITS.md` khi thay file.

## Lưu ý

- Nên dùng bản mới của Chrome, Edge, Firefox hoặc Safari.
- Trình duyệt chỉ cho phát âm thanh sau khi bạn bấm nút, nên nhạc bắt đầu từ lúc bấm **Vào đường đua**.
- Người thắng được bốc ngẫu nhiên ngay khi vào đường đua, bằng bộ sinh số ngẫu nhiên an toàn của trình duyệt (`crypto`). Phần đua chỉ là hiệu ứng: thuyền vượt nhau để thêm hồi hộp, nhưng không ảnh hưởng kết quả.

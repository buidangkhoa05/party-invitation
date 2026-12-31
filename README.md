<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/d59e2f70-ef61-49e7-b080-821e39d35d0c

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Thiệp theo tenant

| Đường dẫn | Nội dung |
|---|---|
| `/<tenant>/<tên khách>` | Thiệp chỉ đọc |
| `/<tenant>?name=<tên khách>` | Như trên; tên gì hiện nấy |
| `/admin` | Thêm, sửa, xoá tenant (chỉ khi chạy `npm run dev`, cần mật khẩu) |

Mỗi tenant có thể tải logo riêng; để trống thì dùng huy hiệu mặc định.

Bấm **Lưu** ở `/admin` sẽ ghi vào `src/data/tenants.json`. Build và deploy lại để áp dụng.
Máy chủ tĩnh cần trả về `index.html` cho mọi đường dẫn.

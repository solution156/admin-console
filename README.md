# Admin Console
Bản local tách từ CP `web/admin/`, `web/app.mjs`, `web/client.mjs` và CSS. Trang `/admin/` chỉ gọi API; việc cấp revision do API xét theo project, actor và OIDC client. Phục vụ root `web/` qua HTTPS cùng origin với proxy API; cấu hình site do owner điền từ `config.example.json`, không chứa Secret. Chưa cutover; CP vẫn phục vụ bản cũ.

`node --test tests/*.test.mjs` và `node --check web/app.mjs`. `tests/http-fixture.mjs` gọi cùng action + HTTP client như trang thật; chạy qua bộ kiểm `TestSplitPGFlow` trong GitOps, với biến `TEN_ADMIN_JS` trỏ tới script này. Test dùng Go API, quyền PostgreSQL thật và actor giả lập; không phải kiểm login IdP thật. Owner UI ở repo này; shared client giữ nguyên bản đã kiểm của CP cho tới khi có dependency đóng phiên bản.

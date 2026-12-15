// scripts/getYoutubeToken.js
// Chạy MỘT LẦN để lấy refresh token của tài khoản hội viên.
require("dotenv").config();
const http = require("http");
const { OAuth2Client } = require("google-auth-library");

const PORT = 3100;
const REDIRECT_URI = `http://localhost:${PORT}/oauth2callback`;

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    REDIRECT_URI
);

const authUrl = client.generateAuthUrl({
    access_type: "offline",   // để nhận refresh token
    prompt: "consent",        // ép hiện màn hình đồng ý, đảm bảo có refresh token
    scope: ["https://www.googleapis.com/auth/youtube.force-ssl"]
});

console.log("Mở link này bằng trình duyệt, đăng nhập bằng TÀI KHOẢN HỘI VIÊN:\n");
console.log(authUrl);

http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    if (url.pathname !== "/oauth2callback") return res.end();

    const code = url.searchParams.get("code");
    if (!code) {
        res.end("Không nhận được code. Lỗi: " + (url.searchParams.get("error") || "không rõ"));
        return;
    }

    try {
        const { tokens } = await client.getToken(code);
        console.log("\nDán dòng này vào .env:\n");
        console.log("YOUTUBE_REFRESH_TOKEN=" + tokens.refresh_token);
        res.end("Xong, quay lại terminal để lấy refresh token.");
    } catch (err) {
        console.error("Lỗi đổi code lấy token:", err.message);
        res.end("Lỗi, xem terminal.");
    }

    setTimeout(() => process.exit(0), 500);
}).listen(PORT);
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authenticate = require("./middleware/authenticate");
const guestReadOnly = require("./middleware/guestReadOnly");
const requireAuth = require("./middleware/requireAuth");

const app = express();

// Import routes
const videoRoutes = require("./routes/videoRoutes");
const folderVideoRouter = require("./routes/folderVideoRouter");
const keysDeCodeVideoRouter = require("./routes/keysDeCodeVideoRouter");
const barRoutes = require("./routes/barRoutes");
const explanationRoutes = require("./routes/explanationRoutes");
const barRelationshipRoutes = require("./routes/barRelationshipRoutes");
const allCodeRoutes = require("./routes/allCodeRoutes");
const userRoutes = require("./routes/userRoutes");
const scoreUserRoutes = require("./routes/scoreUserRoutes");
const createReviewRouter = require("./routes/createReviewRouter");
const searchRoutes = require("./routes/searchRoutes");
const barReactionRoutes = require("./routes/barReactionRoutes");
const authRoutes = require("./routes/authRoutes");
const battlerRoutes = require("./routes/battlerRoutes");
const videoBattlerRoutes = require("./routes/videoBattlerRoutes");
const callLLMRouter = require("./routes/callLLMRouter");
const tavilyRouter = require("./routes/tavilyRouter");
const serperImageRoutes = require("./routes/serperImageRoutes");
const chunkRoutes = require("./routes/chunkRoutes");
const historyChatBotRoutes = require("./routes/historyChatBotRoutes");
const aiChatContextRoutes = require("./routes/aiChatContextRoutes");
const checkTheRhymeRoutes = require("./routes/checkTheRhymeRoutes");
const facebookPostsRoutes = require("./routes/facebookPostsRoutes");
const facebookCommentsRoutes = require("./routes/facebookCommentsRoutes");
const dramaRoutes = require("./routes/dramaRoutes");
const dramaEventRoutes = require("./routes/dramaEventRoutes");
const reviewDramaRoutes = require("./routes/reviewDramaRoutes");
const commentRoutes = require("./routes/commentRoutes");
const replyCommentRoutes = require("./routes/replyCommentRoutes");
const reactionCommentRoutes = require("./routes/reactionCommentRoutes");
const AIRecomentRoutes = require("./routes/AIRecomentRoutes");
const workerRoutes = require("./routes/workerRoutes");
const appAuthRouter = require("./routes/appAuthRouter");

// const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
//     .split(",")
//     .map(s => s.trim());

// app.use(cors({ origin: allowedOrigins }));
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({
    limit: "50mb",
    extended: true
}));

app.get("/", (req, res) => {
    res.send("DissLens Backend running");
});

// API dành riêng cho Worker (không cần authenticate)
app.use("/api/worker", workerRoutes);
// API chấm điểm user
app.use("/api/score-user", scoreUserRoutes);

// Route login KHÔNG cần authenticate (vì đây là nơi tạo token, chưa có token)
app.use("/api/auth", authRoutes);
app.use("/api/auth/app", appAuthRouter);
// 👇 Áp dụng cho toàn bộ route bên dưới
app.use(authenticate);
app.use(guestReadOnly);

// nếu không có token hoặc không hợp lệ => trả về 401 Unauthorized
// app.use(requireAuth);

app.use("/api/videos", videoRoutes);
app.use("/api/bars", barRoutes);
app.use("/api/explanations", explanationRoutes);
app.use("/api/bar-relationships", barRelationshipRoutes);
app.use("/api/allcodes", allCodeRoutes);
app.use("/api/users", userRoutes);
app.use("/api/battlers", battlerRoutes);
app.use("/api/review", createReviewRouter);
app.use("/api/search", searchRoutes);
app.use("/api/bar-reactions", barReactionRoutes);
app.use("/api/video-battlers", videoBattlerRoutes);
app.use("/api/call-llm", callLLMRouter);
app.use("/api/search-tavily", tavilyRouter);
app.use("/api/search-images", serperImageRoutes);
app.use("/api/chunks", chunkRoutes);
app.use("/api/history-chat-bots", historyChatBotRoutes);
app.use("/api/ai-chat-context", aiChatContextRoutes);
app.use("/api/check-the-rhyme", checkTheRhymeRoutes);
app.use("/api/facebook-posts", facebookPostsRoutes);
app.use("/api/facebook-comments", facebookCommentsRoutes);
app.use("/api/dramas", dramaRoutes);
app.use("/api/drama-events", dramaEventRoutes);
app.use("/api/review-drama", reviewDramaRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/replies", replyCommentRoutes);
app.use("/api/reaction-comments", reactionCommentRoutes);
app.use("/api/ai-recommendations", AIRecomentRoutes);
app.use("/api/folder-videos", folderVideoRouter);
app.use("/api/keys", keysDeCodeVideoRouter);


app.listen(3001, () => {
    console.log("Server started at port 3001");
});
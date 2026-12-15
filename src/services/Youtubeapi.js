// // services/youtube/youtubeApi.js
// // Chỉ chịu trách nhiệm gọi API YouTube. Không biết gì về mapping dữ liệu hay nghiệp vụ.

// const axios = require("axios");
// const API_KEY = process.env.YOUTUBE_API_KEY;

// /**
//  * Lấy toàn bộ comment thread (top-level comments) của 1 video, có phân trang.
//  * @param {string} videoId
//  * @param {AbortSignal} signal - dùng để hủy giữa chừng
//  */
// const fetchCommentThreads = async (videoId, signal) => {
//     const allItems = [];
//     let nextPageToken = null;

//     do {
//         const response = await axios.get(
//             "https://www.googleapis.com/youtube/v3/commentThreads",
//             {
//                 params: {
//                     part: "snippet",
//                     videoId,
//                     maxResults: 100,
//                     key: API_KEY,
//                     pageToken: nextPageToken
//                 },
//                 signal
//             }
//         );

//         nextPageToken = response.data.nextPageToken;
//         allItems.push(...response.data.items);
//     } while (nextPageToken);

//     return allItems;
// };

// /**
//  * Lấy toàn bộ reply của 1 comment cha, có phân trang.
//  * @param {string} parentId
//  * @param {AbortSignal} signal
//  */
// const fetchReplies = async (parentId, signal) => {
//     const allItems = [];
//     let nextPageToken = null;

//     do {
//         const response = await axios.get(
//             "https://www.googleapis.com/youtube/v3/comments",
//             {
//                 params: {
//                     part: "snippet",
//                     parentId,
//                     maxResults: 100,
//                     pageToken: nextPageToken,
//                     key: API_KEY
//                 },
//                 signal
//             }
//         );

//         nextPageToken = response.data.nextPageToken;
//         allItems.push(...response.data.items);
//     } while (nextPageToken);

//     return allItems;
// };

// /**
//  * Lấy thông tin 1 video (title, description, ...).
//  * @param {string} videoId
//  * @param {AbortSignal} signal
//  * @returns {Promise<object|null>} item đầu tiên của videos.list, hoặc null nếu không tìm thấy
//  */
// const fetchVideoDetails = async (videoId, signal) => {
//     const response = await axios.get(
//         "https://www.googleapis.com/youtube/v3/videos",
//         {
//             params: {
//                 part: "snippet",
//                 id: videoId,
//                 key: API_KEY
//             },
//             signal
//         }
//     );

//     return response.data.items[0] || null;
// };


// module.exports = {
//     fetchCommentThreads,
//     fetchReplies,
//     fetchVideoDetails
// };


// services/youtube/youtubeApi.js
// Chỉ chịu trách nhiệm gọi API YouTube. Không biết gì về mapping dữ liệu hay nghiệp vụ.

const axios = require("axios");
const { OAuth2Client } = require("google-auth-library");

const oauth = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
);
oauth.setCredentials({ refresh_token: process.env.YOUTUBE_REFRESH_TOKEN });

// Tự động đổi refresh token lấy access token mới khi hết hạn
const authHeaders = async () => {
    const { token } = await oauth.getAccessToken();
    return { Authorization: `Bearer ${token}` };
};

/**
 * Lấy toàn bộ comment thread (top-level comments) của 1 video, có phân trang.
 */
const fetchCommentThreads = async (videoId, signal) => {
    const allItems = [];
    let nextPageToken = null;

    do {
        const response = await axios.get(
            "https://www.googleapis.com/youtube/v3/commentThreads",
            {
                params: {
                    part: "snippet",
                    videoId,
                    maxResults: 100,
                    pageToken: nextPageToken || undefined
                },
                headers: await authHeaders(),
                signal
            }
        );

        nextPageToken = response.data.nextPageToken;
        allItems.push(...response.data.items);
    } while (nextPageToken);

    return allItems;
};

/**
 * Lấy toàn bộ reply của 1 comment cha, có phân trang.
 */
const fetchReplies = async (parentId, signal) => {
    const allItems = [];
    let nextPageToken = null;

    do {
        const response = await axios.get(
            "https://www.googleapis.com/youtube/v3/comments",
            {
                params: {
                    part: "snippet",
                    parentId,
                    maxResults: 100,
                    pageToken: nextPageToken || undefined
                },
                headers: await authHeaders(),
                signal
            }
        );

        nextPageToken = response.data.nextPageToken;
        allItems.push(...response.data.items);
    } while (nextPageToken);

    return allItems;
};

/**
 * Lấy thông tin 1 video (title, description, ...).
 * @returns {Promise<object|null>}
 */
const fetchVideoDetails = async (videoId, signal) => {
    const response = await axios.get(
        "https://www.googleapis.com/youtube/v3/videos",
        {
            params: {
                part: "snippet",
                id: videoId
            },
            headers: await authHeaders(),
            signal
        }
    );

    return response.data.items[0] || null;
};

module.exports = {
    fetchCommentThreads,
    fetchReplies,
    fetchVideoDetails
};
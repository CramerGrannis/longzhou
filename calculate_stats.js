const fs = require('fs');

function parseCSV(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n').filter(line => line.trim());
    const headers = lines[0].replace(/"/g, '').split(',');
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        const values = [];
        let currentValue = '';
        let inQuotes = false;
        for (let j = 0; j < line.length; j++) {
            if (line[j] === '"') {
                inQuotes = !inQuotes;
            } else if (line[j] === ',' && !inQuotes) {
                values.push(currentValue);
                currentValue = '';
            } else {
                currentValue += line[j];
            }
        }
        values.push(currentValue);
        const row = {};
        headers.forEach((header, idx) => {
            row[header] = values[idx];
        });
        rows.push(row);
    }
    return rows;
}

// YouTube数据
const ytData = parseCSV('data/dataset_youtube-scraper_2026-07-15_14-30-04-453.csv');
let ytViews = 0;
let ytLikes = 0;
let ytComments = 0;
ytData.forEach(row => {
    ytViews += parseInt(row.viewCount) || 0;
    ytLikes += parseInt(row.likes) || 0;
    ytComments += parseInt(row.commentsCount) || 0;
});
console.log(`YouTube: ${ytData.length}条视频, 播放量=${(ytViews/10000).toFixed(0)}万, 点赞=${(ytLikes/10000).toFixed(0)}万, 评论=${ytComments}`);

// TikTok数据（评论数据）
const tkData = parseCSV('data/tiktok.csv');
let tkLikes = 0;
let tkComments = 0;
tkData.forEach(row => {
    tkLikes += parseInt(row.diggCount) || 0;
    tkComments += parseInt(row.replyCommentTotal) || 0;
});
console.log(`TikTok: ${tkData.length}条评论, 点赞=${(tkLikes/10000).toFixed(0)}万, 评论=${tkComments}`);

// Facebook数据
const fbData = parseCSV('data/Facebook.csv');
let fbReactions = 0;
let fbComments = 0;
fbData.forEach(row => {
    fbReactions += parseInt(row.reactions_count) || 0;
    fbComments += parseInt(row.comments_count) || 0;
});
console.log(`Facebook: ${fbData.length}条帖子, 互动=${(fbReactions/10000).toFixed(0)}万, 评论=${fbComments}`);

// 总计
const totalViews = ytViews;
const totalInteractions = ytLikes + tkLikes + fbReactions;
const totalComments = ytComments + tkComments + fbComments;

console.log(`\n总计：`);
console.log(`播放量: ${(totalViews/10000).toFixed(0)}万`);
console.log(`互动量: ${(totalInteractions/10000).toFixed(0)}万`);
console.log(`评论数: ${totalComments}`);

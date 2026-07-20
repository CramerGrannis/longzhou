import csv

# YouTube数据
yt_views = 0
yt_likes = 0
with open('data/dataset_youtube-scraper_2026-07-15_14-30-04-453.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        try:
            yt_views += int(row['viewCount']) if row['viewCount'] else 0
            yt_likes += int(row['likes']) if row['likes'] else 0
        except:
            pass
print(f'YouTube: 播放量={yt_views:,}, 点赞={yt_likes:,}')

# TikTok数据（评论数据，统计点赞）
tk_likes = 0
with open('data/tiktok.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        try:
            tk_likes += int(row['diggCount']) if row['diggCount'] else 0
        except:
            pass
print(f'TikTok: 点赞={tk_likes:,}')

# Facebook数据
fb_reactions = 0
fb_comments = 0
with open('data/Facebook.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        try:
            fb_reactions += int(row['reactions_count']) if row['reactions_count'] else 0
            fb_comments += int(row['comments_count']) if row['comments_count'] else 0
        except:
            pass
print(f'Facebook: 互动={fb_reactions:,}, 评论={fb_comments:,}')

total_views_or_likes = yt_views + tk_likes + fb_reactions
print(f'\n总计（播放量+互动数）: {total_views_or_likes:,}')

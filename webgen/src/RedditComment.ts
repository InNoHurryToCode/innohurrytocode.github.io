export interface RedditComment
{
    author: string;
    points: string;
    date: string;
    content: string;
    children: RedditComment[];
}

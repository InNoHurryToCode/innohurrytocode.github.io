export class ArticleMetadata
{
    title: string;
    date: string;
    community: string;
    sourceUrl: string;

    constructor(title: string, date: string, community: string, sourceUrl: string)
    {
        this.title = title;
        this.date = date;
        this.community = community;
        this.sourceUrl = sourceUrl;
    }
}

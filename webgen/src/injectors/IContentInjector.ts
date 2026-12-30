export interface IContentInjector
{
    type: string;
    inject(page: string, metadata: any): string;
}

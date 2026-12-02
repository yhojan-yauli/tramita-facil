import type makeWASocket from '@adiwajshing/baileys';
import type { NewsletterMetadata } from '@adiwajshing/baileys/lib/Types';
import { ChannelPagination, ChannelSearchByText, ChannelSearchByView } from '@waha/structures/channels.dto';
export interface NewsletterSearchResponse {
    page: ChannelPagination;
    newsletters: NewsletterMetadata[];
}
export declare class NowebClient {
    private sock;
    constructor(sock: ReturnType<typeof makeWASocket>);
    searchChannelsByView(query: ChannelSearchByView): Promise<NewsletterSearchResponse>;
    searchChannelsByText(query: ChannelSearchByText): Promise<NewsletterSearchResponse>;
}

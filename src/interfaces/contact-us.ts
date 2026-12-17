import type { SeoData } from '@shared/seo/seo';
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { Logo } from "./shared";
import type { BodyComponent } from "./home";

export interface ContactInfo {
    id: string;
    email: string;
    phone: string;
    image: Logo | null;
}

export interface ContactUs {
    data: {
        id: string;
        title: string;
        seo?: SeoData | null;
        image: Logo | null;
        body: BlocksContent;
        contactInfo: ContactInfo;
        Body?: BodyComponent[];
    }
}
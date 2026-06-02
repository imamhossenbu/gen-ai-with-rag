import { indexTheDocument } from "./prepare";

const filePath: string = './company_policy.pdf';


async function startIndexing() {
    const documents = await indexTheDocument(filePath);
}

startIndexing().catch(err => {
    console.error("ইনডেক্সিং প্রক্রিয়ায় ত্রুটি:", err);
});
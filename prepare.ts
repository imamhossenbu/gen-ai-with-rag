import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { Document } from "@langchain/core/documents";


export async function indexTheDocument(filePath: string): Promise<Document[]> {
    try {
        const loader = new PDFLoader(filePath, {
            splitPages: false 
        });
        
        const doc = await loader.load();
        
        console.log(doc[0].pageContent);
        
        return doc;
    } catch (error) {
        console.error("❌ PDFLoader দিয়ে ফাইল লোড করতে সমস্যা হয়েছে:", error);
        throw error;
    }
}
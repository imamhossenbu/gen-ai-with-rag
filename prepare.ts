import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

export async function indexTheDocument(filePath: string): Promise<Document[]> {
  try {
    const loader = new PDFLoader(filePath, {
      splitPages: false,
    });

    const doc = await loader.load();
    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 100,
      chunkOverlap: 0,
    });

    const chunks = await textSplitter.splitDocuments(doc);
    console.log(chunks);

    return doc;
  } catch (error) {
    console.error("❌ PDFLoader দিয়ে ফাইল লোড করতে সমস্যা হয়েছে:", error);
    throw error;
  }
}

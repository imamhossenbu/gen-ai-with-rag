<div align="center">

<img src="docs/images/cover.webp" width="100%" alt="Company Policy Chatbot cover with a sample of its code">

# Company Policy Chatbot

**A first step towards a chatbot that answers from a company-policy PDF**

<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white" alt="LangChain">

</div>

---

## What works now

- Loads a company-policy PDF
- Splits it into small chunks, ready for embedding

## Next steps

- Create embeddings and store them in a vector database
- Retrieve the matching chunks for a question
- Pass them to a language model to write the answer

## Run locally

```bash
git clone https://github.com/imamhossenbu/gen-ai-with-rag.git
cd gen-ai-with-rag
npm install
npx tsx rag.ts
```

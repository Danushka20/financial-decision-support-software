from fastapi import FastAPI, UploadFile, File, Form, HTTPException, BackgroundTasks
from pydantic import BaseModel
import uvicorn
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="Financial AI Service")

class QueryRequest(BaseModel):
    query: str
    company_id: str
    conversation_id: str = None

class IngestRequest(BaseModel):
    file_path: str
    document_id: str
    company_id: str

@app.get("/")
def read_root():
    return {"status": "online", "service": "Financial AI Assistant"}

@app.post("/ingest")
async def ingest_document(request: IngestRequest, background_tasks: BackgroundTasks):
    """
    Trigger RAG ingestion for a document.
    Processed in background.
    """
    # Verify file exists
    if not os.path.exists(request.file_path):
        raise HTTPException(status_code=404, detail="File not found")
        
    # Add to background task queue
    background_tasks.add_task(process_document, request.file_path, request.document_id, request.company_id)
    
    return {"status": "accepted", "message": "Document ingestion started"}

@app.post("/query")
async def query_rag(request: QueryRequest):
    """
    Query the Financial RAG.
    """
    # Mock response for now
    return {
        "answer": f"I received your query: '{request.query}'. I am currently being implemented, but soon I will answer based on company {request.company_id}'s data.",
        "sources": []
    }

def process_document(file_path: str, doc_id: str, company_id: str):
    """
    Background task to process the document.
    Real RAG logic will go here.
    """
    print(f"Processing document {doc_id} from {file_path}...")
    # TODO: Implement Unstructured.io parsing and ChromaDB embedding here
    import time
    time.sleep(2) # Simulate work
    print(f"Document {doc_id} processed successfully.")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

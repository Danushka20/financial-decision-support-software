<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class IngestDocumentJob implements ShouldQueue
{
    use Queueable;

    public $documentId;
    public $filePath;
    public $companyId;

    /**
     * Create a new job instance.
     */
    public function __construct(string $documentId, string $filePath, string $companyId)
    {
        $this->documentId = $documentId;
        $this->filePath = $filePath;
        $this->companyId = $companyId;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Log::info("Starting ingestion for document: {$this->documentId}");

        try {
            // Python Service URL (Assume running on port 8001)
            $response = Http::post('http://127.0.0.1:8001/ingest', [
                'document_id' => $this->documentId,
                'file_path' => $this->filePath,
                'company_id' => $this->companyId,
            ]);

            if ($response->successful()) {
                Log::info("Document ingestion triggered successfully for {$this->documentId}");
                // TODO: Update document status to 'processing' in DB
            } else {
                Log::error("Failed to trigger ingestion for {$this->documentId}: " . $response->body());
                // TODO: Update document status to 'failed'
            }
        } catch (\Exception $e) {
            Log::error("Connection error to AI Service: " . $e->getMessage());
            $this->fail($e);
        }
    }
}

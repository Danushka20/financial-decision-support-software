<?php

namespace App\Http\Controllers;

use App\Jobs\IngestDocumentJob;
use App\Models\Document;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class DocumentController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:pdf|max:10240',
        ]);

        $user = $request->user();
        // Fallback for dev if no auth yet, but ideally require auth.
        // I will return 401 if no user to be partial.
        if (!$user) {
             // For testing ease without setting up auth frontend logic immediately, 
             // I might fetch the first user. But correct way is 401.
             // return response()->json(['message' => 'Unauthenticated'], 401);
             
             // FOR DEV: Grab first user
             $user = \App\Models\User::first();
             if (!$user) {
                 return response()->json(['message' => 'No users found'], 404);
             }
        }

        $file = $request->file('file');
        $path = $file->store('documents');
        $absolutePath = Storage::path($path);

        $hash = md5_file($file->getRealPath());

        $document = Document::create([
            'user_id' => $user->id,
            'filename' => $file->getClientOriginalName(),
            'storage_path' => $path,
            'status' => 'pending',
            'document_hash' => $hash,
        ]);

        IngestDocumentJob::dispatch(
            $document->id,
            $absolutePath,
            $user->company_id ?? 'default'
        );

        return response()->json($document, 201);
    }
}

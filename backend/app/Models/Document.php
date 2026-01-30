<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Document extends Model
{
    use HasFactory, HasUlids;

    protected $fillable = [
        'user_id',
        'filename',
        'storage_path',
        'status',
        'document_hash',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}

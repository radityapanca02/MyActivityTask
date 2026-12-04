<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Learning extends Model
{
    protected $table = 'learning_logs';

    protected $fillable = [
        'content',
        'learned_at',
        'user_id'
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Conversation;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function store(Request $request, $id) {
        $conversation = Conversation::findOrFail($id);

        $message = $conversation
            ->messages()
            ->create([
                'body' => $request->body,
                'user_id' => $request->user()->id,
            ]);

        return $message->load('user');
    }

    public function index(Request $request, $id) {
        return Conversation::find($id)->messages()->with('user')->get();
    }
}

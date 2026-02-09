<?php

namespace App\Http\Controllers;

use App\Models\Conversation;
use Illuminate\Http\Request;

class ConversationController extends Controller
{
    public function index(Request $request) {
        return Conversation::with('users')
            ->whereHas('users', function ($q) use ($request) {
                $q->where('users.id', $request->user()->id);
            })->get();
    }

    public function show($id) {
        return Conversation::with(['messages.user', 'users'])->findOrFail($id);
    }

    public function store(Request $request) {
        $request->validate([
            'title' => 'required|string',
            'body' => 'required|string',
            'recipient_id' => 'required|exists:users,id',
        ]);

        $conversation = Conversation::create([
            'title' => $request->title,
            'user_id' => $request->user()->id,
        ]);

        // Relacionar ambos usuarios
        $conversation->users()->attach([$request->user()->id, $request->recipient_id]);

        // Crear primer mensaje
        $conversation->messages()->create([
            'body' => $request->body,
            'user_id' => $request->user()->id,
        ]);

        return $conversation->load(['users', 'messages.user']);
    }
}

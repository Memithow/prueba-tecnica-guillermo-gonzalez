<?php

namespace App\Exceptions;

use Exception;
use Illuminate\Http\JsonResponse;

class InvalidCredentialsException extends Exception
{
    public function render($request): JsonResponse {
        return response()->json([
            'message' => 'Las credenciales no son correctas.'
        ], 401);
    }
}

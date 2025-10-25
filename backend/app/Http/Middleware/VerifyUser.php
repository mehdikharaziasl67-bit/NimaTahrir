<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyUser
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = User::where('email', $request->query('email'))->first();

        if (!$user || !$user->is_verified) {
            return response()->json(['message' => 'دسترسی غیرمجاز. لطفاً ابتدا وارد شوید.'], 403);
        }

        return $next($request);
    }
}

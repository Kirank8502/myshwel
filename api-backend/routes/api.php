<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Admin;
use App\Http\Controllers\Public;

// Public routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::get('/posts', [Public\PostController::class, 'index']);
Route::get('/posts/{slug}', [Public\PostController::class, 'show']);
Route::get('/footer-settings', [Public\FooterSettingsController::class, 'show']);

// Protected Admin routes
Route::middleware(['auth:sanctum', 'is_admin'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [Admin\DashboardController::class, 'index']);
    Route::put('/footer-settings', [Public\FooterSettingsController::class, 'update']);
    Route::apiResource('/posts', Admin\PostController::class);
    Route::apiResource('/users', Admin\UserController::class);
});

// Auth (protected)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});
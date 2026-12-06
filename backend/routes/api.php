<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DramaController;
use App\Http\Controllers\Api\GatoController;
use App\Http\Controllers\Api\LibroController;
use App\Http\Controllers\Api\PanelController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

// Públicas
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Autenticados (admin y cliente): solo lectura
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/stats', [PanelController::class, 'stats']);

    Route::get('/libros', [LibroController::class, 'index']);
    Route::get('/libros/{id}', [LibroController::class, 'show']);

    Route::get('/gatos', [GatoController::class, 'index']);
    Route::get('/gatos/{gato}', [GatoController::class, 'show']);

    Route::get('/dramas', [DramaController::class, 'index']);
    Route::get('/dramas/{drama}', [DramaController::class, 'show']);

    // Solo admin: crear, editar, eliminar y gestionar usuarios
    Route::middleware('admin')->group(function () {
        Route::post('/libros', [LibroController::class, 'store']);
        Route::put('/libros/{id}', [LibroController::class, 'update']);
        Route::delete('/libros/{id}', [LibroController::class, 'destroy']);

        Route::post('/gatos', [GatoController::class, 'store']);
        Route::put('/gatos/{gato}', [GatoController::class, 'update']);
        Route::delete('/gatos/{gato}', [GatoController::class, 'destroy']);

        Route::post('/dramas', [DramaController::class, 'store']);
        Route::put('/dramas/{drama}', [DramaController::class, 'update']);
        Route::delete('/dramas/{drama}', [DramaController::class, 'destroy']);

        Route::get('/usuarios', [UserController::class, 'index']);
        Route::post('/usuarios', [UserController::class, 'store']);
        Route::get('/usuarios/{user}', [UserController::class, 'show']);
        Route::put('/usuarios/{user}', [UserController::class, 'update']);
        Route::delete('/usuarios/{user}', [UserController::class, 'destroy']);
    });
});

<?php

use App\Http\Controllers\WaterIntakeController;
use Illuminate\Support\Facades\Route;

Route::get('/water-intakes/today', [WaterIntakeController::class, 'today']);
Route::post('/water-intakes', [WaterIntakeController::class, 'store']);
Route::delete('/water-intakes/{waterIntake}', [WaterIntakeController::class, 'destroy']);

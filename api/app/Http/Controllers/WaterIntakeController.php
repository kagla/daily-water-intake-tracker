<?php

namespace App\Http\Controllers;

use App\Models\WaterIntake;
use Illuminate\Http\Request;

class WaterIntakeController extends Controller
{
    public function today()
    {
        $records = WaterIntake::whereDate('recorded_at', today())
            ->orderByDesc('recorded_at')
            ->get();

        return response()->json([
            'data' => $records,
            'total_amount' => $records->sum('amount'),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'amount' => 'required|integer|min:1|max:2000',
        ]);

        $record = WaterIntake::create([
            'amount' => $validated['amount'],
            'recorded_at' => now(),
        ]);

        return response()->json([
            'data' => $record,
            'message' => '기록이 추가되었습니다.',
        ], 201);
    }

    public function destroy(WaterIntake $waterIntake)
    {
        $waterIntake->delete();

        return response()->json([
            'message' => '기록이 삭제되었습니다.',
        ]);
    }
}

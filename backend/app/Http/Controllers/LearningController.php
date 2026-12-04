<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreLearningRequest;
use App\Http\Requests\UpdateLearningRequest;
use App\Models\Learning;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LearningController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $learning = Learning::where('user_id', $request->user()->id)->orderBy('learned_at', 'desc')->orderBy('created_at', 'desc')->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Learning logs retrivied successful',
            'data' => $learning
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreLearningRequest $request)
    {
        $learning = Learning::create([
            ...$request->validated(),
            'learned_at' => $request->validated('learned_at') ?? now(),
            'user_id' => $request->user()->id
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Learning log created successful',
            'data' => $learning
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, int $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateLearningRequest $request, string $id)
    {
        $learning = Learning::where('user_id', $request->user()->id)
            ->findOrFail($id);

        $learning->update([
            ...$request->validated(),
            'learned_at' => $request->validated(['learned_at']) ?? $learning->learned_at,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Learning log updated successfully',
            'data' => $learning->fresh(),
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, int $id)
    {
        $learning = Learning::where('user_id', $request->user()->id)->findOrFail($id);
        $learning->delete();
        
        return response()->noContent(204);
    }
}

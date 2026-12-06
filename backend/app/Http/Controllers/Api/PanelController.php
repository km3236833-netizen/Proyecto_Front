<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Drama;
use App\Models\Gato;
use App\Models\Libro;
use App\Models\User;
use Illuminate\Http\Request;

class PanelController extends Controller
{
    public function stats(Request $request)
    {
        $stats = [
            'libros' => Libro::count(),
            'gatos'  => Gato::count(),
            'dramas' => Drama::count(),
        ];

        if ($request->user()->role === 'admin') {
            $stats['usuarios'] = User::count();
            $stats['admins']   = User::where('role', 'admin')->count();
        }

        return response()->json($stats, 200);
    }
}

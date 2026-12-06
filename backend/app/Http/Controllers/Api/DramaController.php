<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Drama;
use Illuminate\Http\Request;

class DramaController extends Controller
{
    private const MENSAJES = [
        'required'       => 'El campo :attribute es requerido y no puede estar en blanco.',
        'string'         => 'El campo :attribute debe ser texto.',
        'min.string'     => 'El campo :attribute debe tener al menos :min caracteres.',
        'max.string'     => 'El campo :attribute no puede pasar de :max caracteres.',
        'integer'        => 'El campo :attribute debe ser un número entero.',
        'numeric'        => 'El campo :attribute debe ser un número.',
        'between.numeric' => 'El campo :attribute debe estar entre :min y :max.',
    ];

    private const ATRIBUTOS = [
        'titulo'          => 'título',
        'anio'            => 'año',
        'episodios'       => 'episodios',
        'genero'          => 'género',
        'actor_principal' => 'actor principal',
        'calificacion'    => 'calificación',
    ];

    // $parcial = true en update: solo valida los campos que lleguen
    private function reglas(bool $parcial = false): array
    {
        $s = $parcial ? 'sometimes|' : '';

        return [
            'titulo'          => $s . 'required|string|min:2|max:150',
            'anio'            => $s . 'required|integer|between:1950,' . (date('Y') + 2),
            'episodios'       => $s . 'required|integer|between:1,200',
            'genero'          => $s . 'required|string|min:2|max:50',
            'actor_principal' => $s . 'required|string|min:2|max:100',
            'calificacion'    => 'nullable|numeric|between:0,10',
        ];
    }

    public function index()
    {
        return response()->json(Drama::all(), 200);
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->reglas(), self::MENSAJES, self::ATRIBUTOS);

        return response()->json(Drama::create($data), 201);
    }

    public function show($id)
    {
        return response()->json(Drama::findOrFail($id), 200);
    }

    public function update(Request $request, $id)
    {
        $drama = Drama::findOrFail($id);
        $data = $request->validate($this->reglas(true), self::MENSAJES, self::ATRIBUTOS);

        $drama->update($data);

        return response()->json($drama, 200);
    }

    public function destroy($id)
    {
        Drama::findOrFail($id)->delete();

        return response()->json(['message' => 'Drama eliminado'], 200);
    }
}

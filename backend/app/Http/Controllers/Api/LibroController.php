<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Libro;
use Illuminate\Http\Request;

class LibroController extends Controller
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
        'titulo'           => 'título',
        'autor'            => 'autor',
        'genero'           => 'género',
        'year_publicacion' => 'año de publicación',
    ];

    // $parcial = true en update: solo valida los campos que lleguen
    private function reglas(bool $parcial = false): array
    {
        $s = $parcial ? 'sometimes|' : '';

        return [
            'titulo'           => $s . 'required|string|min:2|max:150',
            'autor'            => $s . 'required|string|min:2|max:100',
            'genero'           => $s . 'required|string|min:2|max:50',
            'year_publicacion' => $s . 'required|integer|between:1000,' . date('Y'),
        ];
    }

    public function index()
    {
        return response()->json(Libro::all(), 200);
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->reglas(), self::MENSAJES, self::ATRIBUTOS);

        return response()->json(Libro::create($data), 201);
    }

    public function show($id)
    {
        return response()->json(Libro::findOrFail($id), 200);
    }

    public function update(Request $request, $id)
    {
        $libro = Libro::findOrFail($id);
        $data = $request->validate($this->reglas(true), self::MENSAJES, self::ATRIBUTOS);

        $libro->update($data);

        return response()->json($libro, 200);
    }

    public function destroy($id)
    {
        Libro::findOrFail($id)->delete();

        return response()->json(['message' => 'Libro eliminado'], 200);
    }
}

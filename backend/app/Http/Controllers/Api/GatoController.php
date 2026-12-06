<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gato;
use Illuminate\Http\Request;

class GatoController extends Controller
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
        'nombre'      => 'nombre',
        'raza'        => 'raza',
        'edad'        => 'edad',
        'color'       => 'color',
        'descripcion' => 'descripción',
    ];

    // $parcial = true en update: solo valida los campos que lleguen
    private function reglas(bool $parcial = false): array
    {
        $s = $parcial ? 'sometimes|' : '';

        return [
            'nombre'      => $s . 'required|string|min:2|max:50',
            'raza'        => $s . 'required|string|min:2|max:50',
            'edad'        => $s . 'required|integer|between:0,30',
            'color'       => $s . 'required|string|min:2|max:30',
            'descripcion' => 'nullable|string|max:500',
        ];
    }

    public function index()
    {
        return response()->json(Gato::all(), 200);
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->reglas(), self::MENSAJES, self::ATRIBUTOS);

        return response()->json(Gato::create($data), 201);
    }

    public function show($id)
    {
        return response()->json(Gato::findOrFail($id), 200);
    }

    public function update(Request $request, $id)
    {
        $gato = Gato::findOrFail($id);
        $data = $request->validate($this->reglas(true), self::MENSAJES, self::ATRIBUTOS);

        $gato->update($data);

        return response()->json($gato, 200);
    }

    public function destroy($id)
    {
        Gato::findOrFail($id)->delete();

        return response()->json(['message' => 'Gato eliminado'], 200);
    }
}

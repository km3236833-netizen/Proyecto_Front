<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Rules\ContrasenaSegura;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Validation\Rule;

// Solo admin (ver middleware 'admin' en routes/api.php)
class UserController extends Controller
{
    private const MENSAJES = [
        'required'                => 'El campo :attribute es requerido.',
        'email.email'             => 'El correo no es válido.',
        'email.unique'            => 'Este correo ya está registrado.',
        'role.in'                 => 'El rol debe ser admin o cliente.',
        'fecha_nacimiento.before' => 'La fecha de nacimiento debe ser anterior a hoy.',
    ];

    public function index()
    {
        return response()->json(
            User::select('id', 'name', 'apellido_paterno', 'apellido_materno', 'fecha_nacimiento', 'email', 'role', 'created_at')
                ->orderBy('id')
                ->get(),
            200
        );
    }

    public function show(User $user)
    {
        return response()->json($user, 200);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'             => 'required|string|min:2|max:100',
            'apellido_paterno' => 'required|string|min:2|max:100',
            'apellido_materno' => 'required|string|min:2|max:100',
            'fecha_nacimiento' => 'required|date|before:today',
            'email'            => 'required|email|max:255|unique:users,email',
            'role'             => 'required|in:admin,cliente',
            'password'         => ['required', new ContrasenaSegura()],
        ], self::MENSAJES);

        $user = new User(Arr::except($data, ['role']));
        $user->role = $data['role'];
        $user->save();

        return response()->json($user->fresh(), 201);
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name'             => 'sometimes|required|string|min:2|max:100',
            'apellido_paterno' => 'sometimes|required|string|min:2|max:100',
            'apellido_materno' => 'sometimes|required|string|min:2|max:100',
            'fecha_nacimiento' => 'sometimes|required|date|before:today',
            'email'            => ['sometimes', 'required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'role'             => 'sometimes|required|in:admin,cliente',
            'password'         => ['nullable', new ContrasenaSegura()],
        ], self::MENSAJES);

        if (isset($data['role']) && $request->user()->id === $user->id && $data['role'] !== $user->role) {
            return response()->json(['message' => 'No puedes cambiar tu propio rol'], 422);
        }

        $user->fill(Arr::except($data, ['role', 'password']));

        if (!empty($data['password'])) {
            $user->password = $data['password']; // se hashea solo (cast 'hashed')
        }
        if (isset($data['role'])) {
            $user->role = $data['role'];
        }

        $user->save();

        return response()->json($user, 200);
    }

    public function destroy(Request $request, User $user)
    {
        if ($request->user()->id === $user->id) {
            return response()->json(['message' => 'No puedes eliminar tu propia cuenta'], 422);
        }

        $user->tokens()->delete();
        $user->delete();

        return response()->json(['message' => 'Usuario eliminado'], 200);
    }
}

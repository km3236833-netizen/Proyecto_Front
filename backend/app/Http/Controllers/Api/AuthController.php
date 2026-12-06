<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Rules\ContrasenaSegura;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name'             => 'required|string|min:2|max:100',
            'apellido_paterno' => 'required|string|min:2|max:100',
            'apellido_materno' => 'required|string|min:2|max:100',
            'fecha_nacimiento' => 'required|date|before:today',
            'email'            => 'required|email|max:255|unique:users,email',
            'password'         => ['required', 'confirmed', new ContrasenaSegura()],
        ], [
            'required'                => 'El campo :attribute es requerido.',
            'email.email'             => 'El correo no es válido.',
            'email.unique'            => 'Este correo ya está registrado.',
            'password.confirmed'      => 'Las contraseñas no coinciden.',
            'fecha_nacimiento.before' => 'La fecha de nacimiento debe ser anterior a hoy.',
        ]);

        // Todo registro público es "cliente". El rol NO se acepta desde el request.
        $user = new User([
            'name'             => $data['name'],
            'apellido_paterno' => $data['apellido_paterno'],
            'apellido_materno' => $data['apellido_materno'],
            'fecha_nacimiento' => $data['fecha_nacimiento'],
            'email'            => $data['email'],
            'password'         => $data['password'],
        ]);
        $user->role = 'cliente';
        $user->save();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['user' => $user->fresh(), 'token' => $token], 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ], [
            'required'    => 'El campo :attribute es requerido.',
            'email.email' => 'El correo no es válido.',
        ]);

        $user = User::where('email', $data['email'])->first();

        if (!$user || !Hash::check($data['password'], $user->password)) {
            return response()->json(['message' => 'Correo o contraseña incorrectos'], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token], 200);
    }

    public function me(Request $request)
    {
        return response()->json($request->user(), 200);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Sesión cerrada'], 200);
    }
}

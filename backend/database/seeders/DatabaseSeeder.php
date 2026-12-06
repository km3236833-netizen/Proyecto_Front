<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->crear('Admin', 'Sistema', 'Principal', 'admin@correo.com', 'Admin123!', 'admin');
        $this->crear('Cliente', 'Demo', 'Prueba', 'cliente@correo.com', 'Cliente123!', 'cliente');
    }

    private function crear(string $name, string $paterno, string $materno, string $email, string $password, string $role): void
    {
        $user = User::firstOrNew(['email' => $email]);
        $user->forceFill([
            'name'             => $name,
            'apellido_paterno' => $paterno,
            'apellido_materno' => $materno,
            'fecha_nacimiento' => '2000-01-01',
            'password'         => $password, // se hashea solo (cast 'hashed')
            'role'             => $role,
        ])->save();
    }
}

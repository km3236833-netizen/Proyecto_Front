<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

class ContrasenaSegura implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $v = (string) $value;

        if (mb_strlen($v) < 8) {
            $fail('La contraseña debe tener al menos 8 caracteres.');
        } elseif (!preg_match('/\p{Lu}/u', $v)) {
            $fail('La contraseña debe incluir al menos una letra mayúscula.');
        } elseif (!preg_match('/\p{Ll}/u', $v)) {
            $fail('La contraseña debe incluir al menos una letra minúscula.');
        } elseif (!preg_match('/\d/', $v)) {
            $fail('La contraseña debe incluir al menos un número.');
        } elseif (!preg_match('/[^\p{L}\p{N}\s]/u', $v)) {
            $fail('La contraseña debe incluir al menos un símbolo (por ejemplo ! @ # $ %).');
        } elseif (preg_match('/\s/', $v)) {
            $fail('La contraseña no debe contener espacios.');
        }
    }
}

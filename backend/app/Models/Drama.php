<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Drama extends Model
{
    protected $table = 'dramas';

    protected $fillable = ['titulo', 'anio', 'episodios', 'genero', 'actor_principal', 'calificacion'];
}

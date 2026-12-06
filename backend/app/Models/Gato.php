<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gato extends Model
{
    protected $table = 'gatos';

    protected $fillable = ['nombre', 'raza', 'edad', 'color', 'descripcion'];
}

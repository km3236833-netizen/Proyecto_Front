<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dramas', function (Blueprint $table) {
            $table->id();
            $table->string('titulo');
            $table->unsignedSmallInteger('anio');
            $table->unsignedSmallInteger('episodios');
            $table->string('genero');
            $table->string('actor_principal');
            $table->decimal('calificacion', 3, 1)->nullable(); // 0 a 10
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dramas');
    }
};

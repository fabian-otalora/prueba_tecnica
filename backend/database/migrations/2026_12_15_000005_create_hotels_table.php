<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hotels', function (Blueprint $table) {
            $table->id();
            $table->string('name', 150)->unique();   // no hay hoteles repetidos
            $table->string('address', 200);
            $table->foreignId('city_id')->constrained()->restrictOnDelete();
            $table->string('nit', 20)->unique();     // un NIT por hotel
            $table->unsignedInteger('max_rooms');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hotels');
    }
};

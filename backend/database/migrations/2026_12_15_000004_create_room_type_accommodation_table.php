<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/** Combinaciones permitidas tipo ↔ acomodación (regla de negocio en BD). */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('room_type_accommodation', function (Blueprint $table) {
            $table->foreignId('room_type_id')->constrained()->cascadeOnDelete();
            $table->foreignId('accommodation_id')->constrained()->cascadeOnDelete();
            $table->primary(['room_type_id', 'accommodation_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('room_type_accommodation');
    }
};

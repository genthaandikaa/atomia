<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Membuat tabel Pilar 5: Disiplin (SP1-SP3), Poin, Badges & KPI (6 Tabel).
     *
     * @return void
     */
    public function up(): void
    {
        Schema::create('violation_rules', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
            $table->string('code', 40);
            $table->string('name', 150);
            $table->integer('default_points');
            $table->string('severity', 24)->default('minor');
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique(['company_id', 'code']);
        });

        Schema::create('point_ledgers', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('violation_rule_id')->nullable()->constrained('violation_rules')->nullOnDelete();
            $table->foreignId('hrd_approval_id')->nullable()->constrained('hrd_approvals')->nullOnDelete();
            $table->string('entry_type', 24);
            $table->integer('points_delta');
            $table->integer('running_balance');
            $table->string('description', 255);
            $table->boolean('is_revoked')->default(false);
            $table->timestamps();

            $table->index(['user_id', 'entry_type', 'created_at']);
        });

        Schema::create('warning_letters', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('issued_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('level', 16);
            $table->integer('trigger_points_total')->default(0);
            $table->longText('ai_draft_content')->nullable();
            $table->longText('final_content')->nullable();
            $table->string('status', 24)->default('draft')->index();
            $table->timestamp('issued_at')->nullable();
            $table->timestamp('acknowledged_at')->nullable();
            $table->timestamps();
        });

        Schema::create('badges', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
            $table->string('code', 40);
            $table->string('name', 100);
            $table->string('description', 255)->nullable();
            $table->string('icon_name', 60)->default('award');
            $table->timestamps();

            $table->unique(['company_id', 'code']);
        });

        Schema::create('user_badges', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('badge_id')->constrained('badges')->cascadeOnDelete();
            $table->timestamp('awarded_at')->useCurrent();
            $table->timestamps();

            $table->unique(['user_id', 'badge_id']);
        });

        Schema::create('monthly_kpi_snapshots', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->unsignedSmallInteger('year');
            $table->unsignedTinyInteger('month');
            $table->unsignedInteger('tasks_assigned')->default(0);
            $table->unsignedInteger('tasks_completed')->default(0);
            $table->unsignedInteger('pull_ahead_completed')->default(0);
            $table->integer('achievement_points')->default(0);
            $table->integer('violation_points')->default(0);
            $table->decimal('kpi_score', 5, 2)->default(0);
            $table->text('ai_executive_summary')->nullable();
            $table->timestamps();

            $table->unique(['user_id', 'year', 'month']);
        });
    }

    /**
     * Menghapus tabel Pilar 5 saat rollback.
     *
     * @return void
     */
    public function down(): void
    {
        Schema::dropIfExists('monthly_kpi_snapshots');
        Schema::dropIfExists('user_badges');
        Schema::dropIfExists('badges');
        Schema::dropIfExists('warning_letters');
        Schema::dropIfExists('point_ledgers');
        Schema::dropIfExists('violation_rules');
    }
};

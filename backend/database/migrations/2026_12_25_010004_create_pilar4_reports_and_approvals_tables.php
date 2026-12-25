<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Membuat tabel Pilar 4: Daily Reports, Evidences, Blocker, HRD Approval & Dispute (5 Tabel).
     *
     * @return void
     */
    public function up(): void
    {
        Schema::create('daily_reports', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->date('report_date');
            $table->text('summary');
            $table->unsignedInteger('work_duration_minutes')->default(0);
            $table->decimal('ai_confidence_score', 5, 2)->nullable();
            $table->string('ai_recommended_action', 32)->nullable();
            $table->text('ai_audit_summary')->nullable();
            $table->string('hrd_status', 24)->default('pending')->index();
            $table->timestamp('submitted_at')->useCurrent();
            $table->timestamps();

            $table->index(['user_id', 'report_date']);
        });

        Schema::create('report_evidences', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('daily_report_id')->constrained('daily_reports')->cascadeOnDelete();
            $table->string('evidence_type', 24);
            $table->string('title', 180)->nullable();
            $table->text('url_or_path');
            $table->json('metadata_json')->nullable();
            $table->boolean('is_auto_verified')->default(false);
            $table->timestamps();
        });

        Schema::create('task_blockers', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->foreignId('reported_by')->constrained('users')->cascadeOnDelete();
            $table->foreignId('helper_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('title', 120);
            $table->string('impact_level', 16)->default('medium');
            $table->text('description');
            $table->string('attachment_path', 255)->nullable();
            $table->boolean('protects_from_penalty')->default(true);
            $table->string('status', 24)->default('active')->index();
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('hrd_approvals', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('daily_report_id')->constrained('daily_reports')->cascadeOnDelete();
            $table->foreignId('reviewer_user_id')->constrained('users')->cascadeOnDelete();
            $table->string('decision', 24);
            $table->integer('final_point_delta')->default(0);
            $table->text('reviewer_note')->nullable();
            $table->text('messenger_official_message')->nullable();
            $table->timestamp('decided_at')->useCurrent();
            $table->timestamps();
        });

        Schema::create('violation_disputes', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('hrd_approval_id')->constrained('hrd_approvals')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->text('reason');
            $table->string('evidence_url', 255)->nullable();
            $table->string('attachment_path', 255)->nullable();
            $table->text('ai_mediator_summary')->nullable();
            $table->string('status', 24)->default('pending')->index();
            $table->foreignId('resolved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('resolution_note')->nullable();
            $table->timestamp('deadline_at')->nullable();
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Menghapus tabel Pilar 4 saat rollback.
     *
     * @return void
     */
    public function down(): void
    {
        Schema::dropIfExists('violation_disputes');
        Schema::dropIfExists('hrd_approvals');
        Schema::dropIfExists('task_blockers');
        Schema::dropIfExists('report_evidences');
        Schema::dropIfExists('daily_reports');
    }
};

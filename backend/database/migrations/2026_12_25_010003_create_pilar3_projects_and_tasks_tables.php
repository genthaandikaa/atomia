<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Membuat tabel Pilar 3: Skill Matrix, Project, Milestone & 30-Day Task Engine (9 Tabel).
     *
     * @return void
     */
    public function up(): void
    {
        Schema::create('skills', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
            $table->string('name', 100);
            $table->string('category', 60)->nullable();
            $table->timestamps();

            $table->unique(['company_id', 'name']);
        });

        Schema::create('user_skills', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('skill_id')->constrained('skills')->cascadeOnDelete();
            $table->unsignedTinyInteger('proficiency_level')->default(3);
            $table->timestamps();

            $table->unique(['user_id', 'skill_id']);
        });

        Schema::create('projects', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
            $table->foreignId('department_id')->nullable()->constrained('departments')->nullOnDelete();
            $table->foreignId('pm_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('name', 180);
            $table->string('code', 40);
            $table->text('goal_brief')->nullable();
            $table->date('start_date');
            $table->date('end_date');
            $table->boolean('skip_weekends')->default(true);
            $table->string('sync_to_git_provider', 16)->default('none');
            $table->string('git_repo_slug', 180)->nullable();
            $table->string('status', 24)->default('draft')->index();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();

            $table->unique(['company_id', 'code']);
        });

        Schema::create('project_members', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('project_role', 40)->default('contributor');
            $table->unsignedTinyInteger('allocation_percent')->default(100);
            $table->timestamps();

            $table->unique(['project_id', 'user_id']);
        });

        Schema::create('project_milestones', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();
            $table->unsignedTinyInteger('week_number');
            $table->string('title', 180);
            $table->text('description')->nullable();
            $table->date('due_date');
            $table->string('external_milestone_id', 64)->nullable();
            $table->string('status', 24)->default('planned');
            $table->timestamps();
        });

        Schema::create('tasks', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();
            $table->foreignId('milestone_id')->nullable()->constrained('project_milestones')->nullOnDelete();
            $table->foreignId('assigned_to')->constrained('users')->cascadeOnDelete();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->unsignedSmallInteger('day_sequence');
            $table->date('scheduled_date');
            $table->date('original_scheduled_date')->nullable();
            $table->string('title', 200);
            $table->text('description')->nullable();
            $table->string('priority', 16)->default('medium');
            $table->string('status', 32)->default('scheduled')->index();
            $table->boolean('is_pull_ahead')->default(false);
            $table->boolean('pull_ahead_penalty_exempt')->default(true);
            $table->timestamp('dispatched_at')->nullable();
            $table->text('ai_morning_briefing')->nullable();
            $table->timestamps();

            $table->index(['assigned_to', 'scheduled_date', 'status']);
            $table->index(['project_id', 'day_sequence']);
        });

        Schema::create('task_acceptance_criteria', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->unsignedSmallInteger('sort_order')->default(1);
            $table->string('criterion_text', 255);
            $table->unsignedTinyInteger('weight_percent')->default(100);
            $table->boolean('is_mandatory')->default(true);
            $table->boolean('employee_checked')->default(false);
            $table->string('ai_status', 24)->default('pending');
            $table->text('ai_note')->nullable();
            $table->timestamps();
        });

        Schema::create('task_dependencies', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->foreignId('depends_on_task_id')->constrained('tasks')->cascadeOnDelete();
            $table->string('dependency_type', 24)->default('finish_to_start');
            $table->timestamps();

            $table->unique(['task_id', 'depends_on_task_id']);
        });

        Schema::create('task_comments', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('author_type', 24)->default('user');
            $table->string('agent_key', 32)->nullable();
            $table->text('body');
            $table->string('external_comment_id', 80)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Menghapus tabel Pilar 3 saat rollback.
     *
     * @return void
     */
    public function down(): void
    {
        Schema::dropIfExists('task_comments');
        Schema::dropIfExists('task_dependencies');
        Schema::dropIfExists('task_acceptance_criteria');
        Schema::dropIfExists('tasks');
        Schema::dropIfExists('project_milestones');
        Schema::dropIfExists('project_members');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('user_skills');
        Schema::dropIfExists('skills');
    }
};

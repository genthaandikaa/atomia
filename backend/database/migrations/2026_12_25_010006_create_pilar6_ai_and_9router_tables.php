<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Membuat tabel Pilar 6: 9Router Multi-LLM Hub, 6 Agents, Prompt Governance & AI Memory (6 Tabel).
     *
     * @return void
     */
    public function up(): void
    {
        Schema::create('ai_providers', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('company_id')->nullable()->constrained('companies')->nullOnDelete();
            $table->string('slug', 40)->unique();
            $table->string('name', 100);
            $table->string('base_url', 255);
            $table->string('api_key_env_var', 80)->default('NINEROUTER_API_KEY');
            $table->json('available_models')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamp('last_synced_at')->nullable();
            $table->timestamps();
        });

        Schema::create('ai_agent_configs', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('ai_provider_id')->nullable()->constrained('ai_providers')->nullOnDelete();
            $table->string('agent_key', 32)->unique();
            $table->string('display_name', 100);
            $table->string('primary_model', 120);
            $table->string('fallback_model', 120)->nullable();
            $table->decimal('temperature', 3, 2)->default(0.20);
            $table->unsignedInteger('max_tokens')->default(2048);
            $table->boolean('supports_json_mode')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('ai_prompt_templates', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->string('agent_key', 32)->index();
            $table->unsignedInteger('version');
            $table->longText('system_prompt');
            $table->longText('user_prompt_template');
            $table->boolean('is_active')->default(false);
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->unique(['agent_key', 'version']);
        });

        Schema::create('ai_agent_logs', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->string('agent_key', 32)->index();
            $table->string('model_used', 120);
            $table->boolean('used_fallback')->default(false);
            $table->string('status', 24)->default('success')->index();
            $table->unsignedInteger('latency_ms')->default(0);
            $table->unsignedInteger('prompt_tokens')->default(0);
            $table->unsignedInteger('completion_tokens')->default(0);
            $table->text('error_message')->nullable();
            $table->json('metadata_json')->nullable();
            $table->timestamp('created_at')->useCurrent()->index();
        });

        Schema::create('ai_agent_memories', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->string('scope_type', 24);
            $table->unsignedBigInteger('scope_id');
            $table->string('agent_key', 32);
            $table->text('memory_summary');
            $table->decimal('importance_score', 4, 2)->default(1.00);
            $table->timestamps();

            $table->index(['scope_type', 'scope_id', 'agent_key']);
        });

        Schema::create('workload_recommendations', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->foreignId('from_user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('to_user_id')->constrained('users')->cascadeOnDelete();
            $table->decimal('burnout_risk_score', 5, 2)->default(0);
            $table->text('reason');
            $table->string('status', 24)->default('pending')->index();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('applied_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Menghapus tabel Pilar 6 saat rollback.
     *
     * @return void
     */
    public function down(): void
    {
        Schema::dropIfExists('workload_recommendations');
        Schema::dropIfExists('ai_agent_memories');
        Schema::dropIfExists('ai_agent_logs');
        Schema::dropIfExists('ai_prompt_templates');
        Schema::dropIfExists('ai_agent_configs');
        Schema::dropIfExists('ai_providers');
    }
};

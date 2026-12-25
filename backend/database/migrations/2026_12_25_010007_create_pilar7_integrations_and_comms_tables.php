<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Membuat tabel Pilar 7: Omnichannel Bot, GitHub/GitLab Sync & Komunikasi (8 Tabel).
     *
     * @return void
     */
    public function up(): void
    {
        Schema::create('integration_channels', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
            $table->string('channel_type', 32);
            $table->string('name', 100);
            $table->string('webhook_endpoint', 255)->nullable();
            $table->string('secret_env_var', 80)->nullable();
            $table->json('config_json')->nullable();
            $table->boolean('is_active')->default(false);
            $table->timestamps();

            $table->unique(['company_id', 'channel_type']);
        });

        Schema::create('user_channel_identities', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('channel_type', 32);
            $table->string('external_identifier', 120);
            $table->string('pairing_code', 12)->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();

            $table->unique(['user_id', 'channel_type']);
            $table->index(['channel_type', 'external_identifier']);
        });

        Schema::create('external_task_links', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->string('provider', 16);
            $table->string('repo_full_name', 180);
            $table->string('external_issue_number', 40);
            $table->string('external_issue_url', 255);
            $table->string('linked_pr_url', 255)->nullable();
            $table->string('last_commit_sha', 64)->nullable();
            $table->string('sync_status', 24)->default('synced');
            $table->timestamp('last_synced_at')->nullable();
            $table->timestamps();

            $table->unique(['provider', 'repo_full_name', 'external_issue_number'], 'external_issue_unique');
        });

        Schema::create('integration_webhook_logs', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->string('channel_type', 32)->index();
            $table->string('direction', 16);
            $table->string('idempotency_key', 120)->unique();
            $table->unsignedSmallInteger('http_status')->nullable();
            $table->unsignedInteger('latency_ms')->default(0);
            $table->json('payload_json')->nullable();
            $table->string('status', 24)->default('processed')->index();
            $table->timestamp('created_at')->useCurrent()->index();
        });

        Schema::create('notifications', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('category', 40)->index();
            $table->string('title', 180);
            $table->text('body');
            $table->string('action_url', 255)->nullable();
            $table->timestamp('read_at')->nullable()->index();
            $table->timestamps();
        });

        Schema::create('notification_preferences', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('event_category', 40);
            $table->boolean('in_app_enabled')->default(true);
            $table->boolean('email_enabled')->default(true);
            $table->boolean('telegram_enabled')->default(true);
            $table->boolean('whatsapp_enabled')->default(false);
            $table->boolean('slack_enabled')->default(false);
            $table->timestamps();

            $table->unique(['user_id', 'event_category']);
        });

        Schema::create('announcements', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
            $table->foreignId('branch_id')->nullable()->constrained('branches')->nullOnDelete();
            $table->foreignId('department_id')->nullable()->constrained('departments')->nullOnDelete();
            $table->foreignId('author_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('title', 180);
            $table->longText('content');
            $table->boolean('is_pinned')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        Schema::create('announcement_reads', function (Blueprint $table): void {
            $table->engine = 'InnoDB';
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';

            $table->id();
            $table->foreignId('announcement_id')->constrained('announcements')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->timestamp('read_at')->useCurrent();
            $table->timestamps();

            $table->unique(['announcement_id', 'user_id']);
        });
    }

    /**
     * Menghapus tabel Pilar 7 saat rollback.
     *
     * @return void
     */
    public function down(): void
    {
        Schema::dropIfExists('announcement_reads');
        Schema::dropIfExists('announcements');
        Schema::dropIfExists('notification_preferences');
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('integration_webhook_logs');
        Schema::dropIfExists('external_task_links');
        Schema::dropIfExists('user_channel_identities');
        Schema::dropIfExists('integration_channels');
    }
};

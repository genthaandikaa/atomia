<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class DomainMigrationsTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Memastikan seluruh 51 tabel domain pada Pilar 1-7 berhasil termigrasi.
     *
     * @return void
     */
    public function test_all_51_domain_tables_exist_after_migration(): void
    {
        $domainTables = [
            // Pilar 1 (9 tabel)
            'companies', 'branches', 'departments', 'positions', 'roles',
            'permissions', 'role_permissions', 'users', 'security_audit_logs',
            // Pilar 2 (8 tabel)
            'work_shifts', 'employee_shift_assignments', 'company_holidays', 'attendances',
            'leave_types', 'leave_balances', 'leave_requests', 'overtime_requests',
            // Pilar 3 (9 tabel)
            'skills', 'user_skills', 'projects', 'project_members', 'project_milestones',
            'tasks', 'task_acceptance_criteria', 'task_dependencies', 'task_comments',
            // Pilar 4 (5 tabel)
            'daily_reports', 'report_evidences', 'task_blockers', 'hrd_approvals', 'violation_disputes',
            // Pilar 5 (6 tabel)
            'violation_rules', 'point_ledgers', 'warning_letters', 'badges', 'user_badges', 'monthly_kpi_snapshots',
            // Pilar 6 (6 tabel)
            'ai_providers', 'ai_agent_configs', 'ai_prompt_templates',
            'ai_agent_logs', 'ai_agent_memories', 'workload_recommendations',
            // Pilar 7 (8 tabel)
            'integration_channels', 'user_channel_identities', 'external_task_links',
            'integration_webhook_logs', 'notifications', 'notification_preferences',
            'announcements', 'announcement_reads',
        ];

        $this->assertCount(51, $domainTables);

        foreach ($domainTables as $table) {
            $this->assertTrue(Schema::hasTable($table), "Tabel domain '{$table}' belum ditemukan.");
        }
    }
}

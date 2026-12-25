<?php

declare(strict_types=1);

return [
    'base_url' => (string) env('NINEROUTER_BASE_URL', 'https://router.gentha.my.id/v1'),
    'api_key' => (string) env('NINEROUTER_API_KEY', ''),
    'timeout_seconds' => (int) env('NINEROUTER_TIMEOUT_SECONDS', 45),

    // Hanya provider Codex (cx/*) yang stabil menerima response_format json_object di 9Router.
    'json_mode_prefixes' => ['cx/'],

    'agents' => [
        'planner' => [
            'display_name' => 'Planner Agent (30-Day WBS)',
            'primary_model' => 'cx/gpt-6.2-sol',
            'fallback_model' => 'ag/gemini-4-hydrogen-high',
            'temperature' => 0.2,
            'max_tokens' => 4096,
        ],
        'auditor' => [
            'display_name' => 'Auditor Agent (Evidence & PR Diff)',
            'primary_model' => 'ag/claude-sonnet-4-6',
            'fallback_model' => 'cx/gpt-5.6-terra-review',
            'temperature' => 0.1,
            'max_tokens' => 2048,
        ],
        'messenger' => [
            'display_name' => 'Messenger Agent (Briefing & Decisions)',
            'primary_model' => 'ag/gemini-3.8-flash',
            'fallback_model' => 'gh/gpt-4o-mini',
            'temperature' => 0.3,
            'max_tokens' => 1024,
        ],
        'analyst' => [
            'display_name' => 'Analyst Agent (Burnout & Rebalance)',
            'primary_model' => 'cx/gpt-5.6-luna',
            'fallback_model' => 'ag/gemini-4-hydrogen-medium',
            'temperature' => 0.2,
            'max_tokens' => 2048,
        ],
        'mediator' => [
            'display_name' => 'Dispute Mediator Agent',
            'primary_model' => 'ag/claude-sonnet-4-6',
            'fallback_model' => 'cx/gpt-5.6-luna',
            'temperature' => 0.2,
            'max_tokens' => 2048,
        ],
        'sp_drafter' => [
            'display_name' => 'SP Drafter Agent (Notice & SP1-SP3)',
            'primary_model' => 'cx/gpt-5.6-luna',
            'fallback_model' => 'gh/gpt-4o',
            'temperature' => 0.2,
            'max_tokens' => 2048,
        ],
    ],
];

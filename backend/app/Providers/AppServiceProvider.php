<?php

declare(strict_types=1);

namespace App\Providers;

use App\Repositories\Interfaces\SystemHealthRepositoryInterface;
use App\Repositories\SystemHealthRepository;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Mendaftarkan binding interface Repository ke implementasinya.
     *
     * @return void
     */
    public function register(): void
    {
        $this->app->bind(
            SystemHealthRepositoryInterface::class,
            SystemHealthRepository::class,
        );
    }

    /**
     * Mengaktifkan perlindungan Eloquent pada environment non-production.
     *
     * @return void
     */
    public function boot(): void
    {
        $isNonProd = ! $this->app->isProduction();

        Model::preventLazyLoading($isNonProd);
        Model::preventSilentlyDiscardingAttributes($isNonProd);
    }
}

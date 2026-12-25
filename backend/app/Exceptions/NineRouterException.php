<?php

declare(strict_types=1);

namespace App\Exceptions;

use RuntimeException;

class NineRouterException extends RuntimeException
{
    /**
     * Membuat exception khusus kegagalan komunikasi atau respons 9Router.
     *
     * @param  string  $message
     * @param  int  $statusCode
     */
    public function __construct(
        string $message,
        public readonly int $statusCode = 502,
    ) {
        parent::__construct($message, $statusCode);
    }
}

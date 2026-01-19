<?php

declare(strict_types=1);

namespace Flowpack\Neos\Debug\Domain\Model\Dto\UiDefinition;

enum MetricValueType: string
{
    case Formatted = 'formatted';
}
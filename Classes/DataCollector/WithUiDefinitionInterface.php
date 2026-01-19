<?php

declare(strict_types=1);

namespace Flowpack\Neos\Debug\DataCollector;

use Flowpack\Neos\Debug\Domain\Model\Dto\UiDefinition\MetricTableDefinition;

interface WithUiDefinitionInterface
{
    public function getUiDefinition(): MetricTableDefinition;
}
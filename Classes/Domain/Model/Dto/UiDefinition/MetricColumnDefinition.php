<?php

declare(strict_types=1);

namespace Flowpack\Neos\Debug\Domain\Model\Dto\UiDefinition;

use Neos\Flow\Annotations as Flow;

#[Flow\Proxy(false)]
class MetricColumnDefinition implements \JsonSerializable
{
    public function __construct(
        protected readonly string $title,
        protected readonly string $value,
        protected readonly ?MetricValueType $valueType = null,
    ) {
    }

    public function jsonSerialize(): array
    {
        $data = [
            'title' => $this->title,
            'value' => $this->value,
        ];
        if ($this->valueType === MetricValueType::Formatted) {
            $data['formatValue'] = true;
        }
        return $data;
    }
}
<?php

declare(strict_types=1);

namespace Flowpack\Neos\Debug\Domain\Model\Dto\UiDefinition;

use Neos\Flow\Annotations as Flow;

#[Flow\Proxy(false)]
class MetricTableDefinition implements \JsonSerializable
{
    protected bool $omitCount = false;
    protected bool $renderEmpty = false;

    public function __construct(
        protected readonly string $title,
        protected readonly ?string $description = null,
        /**
         * @var MetricColumnDefinition[]
         */
        protected array $columns,
    ) {
    }

    public function addColumn(MetricColumnDefinition $column): static
    {
        $this->columns[] = $column;
        return $this;
    }

    public function omitCount(bool $omitCount = true): static
    {
        $this->omitCount = $omitCount;
        return $this;
    }

    public function renderEmpty(bool $renderEmpty = true): static
    {
        $this->renderEmpty = $renderEmpty;
        return $this;
    }

    public function jsonSerialize(): array
    {
        $data = [
            'title' => $this->title,
            'columns' => $this->columns,
        ];
        if ($this->description !== null) {
            $data['description'] = $this->description;
        }
        if ($this->omitCount) {
            $data['omitCount'] = $this->omitCount;
        }
        if ($this->renderEmpty) {
            $data['renderEmpty'] = $this->renderEmpty;
        }
        return $data;
    }
}
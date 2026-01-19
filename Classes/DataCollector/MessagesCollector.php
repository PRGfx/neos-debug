<?php

declare(strict_types=1);

namespace Flowpack\Neos\Debug\DataCollector;

use Flowpack\Neos\Debug\Domain\Model\Dto\Message;
use Flowpack\Neos\Debug\Domain\Model\Dto\UiDefinition\MetricColumnDefinition;
use Flowpack\Neos\Debug\Domain\Model\Dto\UiDefinition\MetricTableDefinition;
use Neos\Flow\Annotations as Flow;

#[Flow\Scope("singleton")]
class MessagesCollector extends AbstractDataCollector implements WithUiDefinitionInterface
{
    /**
     * @var Message[] $messages
     */
    private array $messages = [];

    public function collect(): array
    {
        return $this->messages;
    }

    public function getName(): string
    {
        return 'messages';
    }

    public function addMessage(string $message, string $title = null): void
    {
        $this->messages[] = new Message($message, $title);
    }

    public function getUiDefinition(): MetricTableDefinition
    {
        return new MetricTableDefinition(
            'Messages',
            null,
            [
                new MetricColumnDefinition('Title', 'title'),
                new MetricColumnDefinition('Message', 'message'),
                new MetricColumnDefinition('Timestamp', 'timestamp'),
            ]
        );
    }
}

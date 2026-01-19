import { useComputed } from '@preact/signals';

import { useDebugContext } from '../../context/DebugContext';
import Overlay, { overlayState } from '../../presentationals/Overlay';
import Table from '../../presentationals/Table';
import Notice from '../../presentationals/Notice';
import FormattedValue from '../../presentationals/FormattedValue';

import { css } from '../../styles/css';

const detailsStyle = css`
    summary {
        cursor: pointer;
        padding: 5px 0;

        &:hover {
            color: var(--colors-PrimaryBlueHover);
        }
    }
`;

const MetricTableRenderer = <T extends Record<string, unknown>>(props: {
    definition: MetricRenderingDefinition<T>;
    data: T[];
}) => {
    const { definition, data } = props;

    if (data.length === 0 && !definition.renderEmpty) {
        return null;
    }

    const title = definition.omitCount ? definition.title : `${definition.title} (${data.length})`;

    return (
        <details className={detailsStyle}>
            <summary>{title}</summary>
            {definition.description && <Notice>{definition.description}</Notice>}
            {data.length > 0 && (
                <Table>
                    <thead>
                        <tr>
                            {definition.columns.map((column, i) => (
                                <th key={i}>{column.title}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr key={index}>
                                {definition.columns.map((column, i) => {
                                    const value = item[column.value] as string;
                                    return (
                                        <td key={i}>{column.formatValue ? <FormattedValue value={value} /> : value}</td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </details>
    );
};

const resourceStreamRequestsDefinition: MetricRenderingDefinition<{
    filename: string;
    sha1: string;
    collectionName: string;
}> = {
    title: 'Resource stream requests',
    description:
        'These requests show how many persistent resources are loaded during rendering to read their contents.',
    columns: [
        { title: 'Filename', value: 'filename' },
        { title: 'SHA1', value: 'sha1' },
        { title: 'Collection', value: 'collectionName' },
    ],
    renderEmpty: true,
};

const thumbnailsDefinition: MetricRenderingDefinition<{
    sha1: string;
    usages: number;
}> = {
    title: 'Generated thumbnails',
    columns: [
        { title: 'SHA1', value: 'sha1' },
        { title: 'Usages', value: 'usages' },
    ],
    renderEmpty: true,
};

/**
 * Overlay to display additional metrics like resource stream requests and thumbnails.
 *
 * TODO: Make this overlay more generic and allow to render custom metrics.
 */
const AdditionalMetricsOverlay = () => {
    const visible = useComputed(() => overlayState.value === 'additionalMetrics');
    const {
        debugInfos: { resourceStreamRequests, thumbnails, additionalMetrics },
    } = useDebugContext();

    if (!visible.value) return null;

    return (
        <Overlay title="Other metrics">
            <MetricTableRenderer
                definition={resourceStreamRequestsDefinition}
                data={Object.values(resourceStreamRequests)}
            />
            <MetricTableRenderer
                definition={thumbnailsDefinition}
                data={Object.entries(thumbnails).map(([sha1, usages]) => ({ sha1, usages }))}
            />
            {Object.entries(additionalMetrics).map(([key, metric]) => (
                <MetricTableRenderer
                    key={key}
                    data={Array.isArray(metric.data) ? metric.data : Object.values(metric.data ?? {})}
                    definition={metric.ui as MetricRenderingDefinition}
                />
            ))}
            {Object.keys(additionalMetrics.contentContextMetrics ?? []).length > 0 && (
                <details className={detailsStyle}>
                    <summary>Content context metrics</summary>
                    <Table>
                        <thead>
                            <tr>
                                <th>Identifier</th>
                                {Object.keys(Object.values(additionalMetrics.contentContextMetrics)[0]).map((key) => (
                                    <th key={key}>{key}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {Object.keys(additionalMetrics.contentContextMetrics).map((contextIdentifier: string) => (
                                <tr>
                                    <td>{contextIdentifier}</td>
                                    {Object.keys(additionalMetrics.contentContextMetrics[contextIdentifier]).map(
                                        (key) => (
                                            <td key={key}>
                                                <FormattedValue
                                                    value={
                                                        additionalMetrics.contentContextMetrics[contextIdentifier][key]
                                                    }
                                                />
                                            </td>
                                        ),
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </details>
            )}
        </Overlay>
    );
};

export default AdditionalMetricsOverlay;

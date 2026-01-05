import React, { useMemo } from 'react';
import { FieldType, PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2, useTheme2 } from '@grafana/ui';
import { PanelDataErrorView } from '@grafana/runtime';

interface Props extends PanelProps<SimpleOptions> {}

const getStyles = () => ({
  wrapper: css`
    position: relative;
    font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    overflow: hidden;
  `,
  svg: css`
    position: absolute;
    inset: 0;
  `,
  infoCard: css`
    position: absolute;
    left: 10px;
    bottom: 10px;
    max-width: calc(100% - 20px);
    padding: 10px 12px;
    border-radius: 10px;
    backdrop-filter: blur(6px);
  `,
  row: css`
    display: flex;
    gap: 8px;
    align-items: baseline;
    flex-wrap: wrap;
  `,
  label: css`
    opacity: 0.75;
    font-size: 12px;
  `,
  value: css`
    font-size: 12px;
    font-weight: 600;
  `,
  signature: css`
    margin-top: 6px;
    font-weight: 700;
    font-size: 12px;
    opacity: 0.95;
  `,
});

type Pt = { t: number; v: number };

export const SimplePanel: React.FC<Props> = ({ options, data, width, height, fieldConfig, id }) => {
  const theme = useTheme2();
  const styles = useStyles2(getStyles);

  if (data.series.length === 0) {
    return <PanelDataErrorView fieldConfig={fieldConfig} panelId={id} data={data} needsStringField />;
  }

  // keep it readable
  const maxLines = 4;
  const seriesFrames = (data.series ?? []).slice(0, maxLines);

  const chartSeries: Pt[][] = useMemo(() => {
    const toPoints = (frame: any): Pt[] => {
      const timeField = frame?.fields?.find((f: any) => f.type === FieldType.time);
      const numberField = frame?.fields?.find((f: any) => f.type === FieldType.number);
      if (!timeField || !numberField) return [];

      const tVals = timeField.values;
      const vVals = numberField.values;

      const n = Math.min(tVals.length, vVals.length);
      const pts: Pt[] = [];

      for (let i = 0; i < n; i++) {
        const t = Number(tVals.get(i));
        const v = Number(vVals.get(i));
        if (!Number.isFinite(t) || !Number.isFinite(v)) continue;
        pts.push({ t, v });
      }
      return pts;
    };

    return seriesFrames.map((f: any) => toPoints(f)).filter((p) => p.length > 1);
  }, [seriesFrames]);

  const allPts: Pt[] = useMemo(() => chartSeries.flat(), [chartSeries]);

  const tMin = allPts.length ? Math.min(...allPts.map((p) => p.t)) : 0;
  const tMax = allPts.length ? Math.max(...allPts.map((p) => p.t)) : 1;
  const vMin = allPts.length ? Math.min(...allPts.map((p) => p.v)) : 0;
  const vMax = allPts.length ? Math.max(...allPts.map((p) => p.v)) : 1;

  const padL = 44;
  const padR = 12;
  const padT = 12;
  const padB = 34;

  const x = (t: number) => {
    const denom = tMax - tMin || 1;
    return padL + ((t - tMin) / denom) * (width - padL - padR);
  };

  const y = (v: number) => {
    const denom = vMax - vMin || 1;
    return padT + (1 - (v - vMin) / denom) * (height - padT - padB);
  };

  const lineColors = ['#7EB26D', '#EAB839', '#6ED0E0', '#EF843C'];

  const latestBySeries = useMemo(() => {
    return seriesFrames.map((frame: any, idx: number) => {
      const timeF = frame?.fields?.find((f: any) => f.type === FieldType.time);
      const numF = frame?.fields?.find((f: any) => f.type === FieldType.number);

      const name = frame?.name || `Series ${idx + 1}`;

      if (!timeF || !numF) return { name };

      const n = Math.min(timeF.values.length, numF.values.length);
      if (n <= 0) return { name };

      const last = n - 1;
      const v = Number(numF.values.get(last));
      const t = Number(timeF.values.get(last));

      return {
        name,
        value: Number.isFinite(v) ? v : undefined,
        time: Number.isFinite(t) ? t : undefined,
      };
    });
  }, [seriesFrames]);

  const gridStroke1 = 'rgba(255,255,255,0.08)';
  const gridStroke2 = 'rgba(255,255,255,0.06)';
  const axisStroke = 'rgba(255,255,255,0.22)';

  const infoCardBg = `rgba(0,0,0,0.40)`;
  const infoCardBorder = `rgba(255,255,255,0.10)`;

  return (
    <div
      className={cx(
        styles.wrapper,
        css`
          width: ${width}px;
          height: ${height}px;
        `
      )}
    >
      <svg className={styles.svg} width={width} height={height}>
        {chartSeries.length === 0 ? (
          <text x={padL} y={padT + 14} fontSize={12} fill={theme.colors.text.secondary}>
            No time series data found in query result.
          </text>
        ) : (
          <>
            {/* Grid */}
            {Array.from({ length: 5 }).map((_, i) => {
              const yy = padT + (i * (height - padT - padB)) / 4;
              return (
                <line
                  key={`gy-${i}`}
                  x1={padL}
                  x2={width - padR}
                  y1={yy}
                  y2={yy}
                  stroke={gridStroke1}
                />
              );
            })}
            {Array.from({ length: 7 }).map((_, i) => {
              const xx = padL + (i * (width - padL - padR)) / 6;
              return (
                <line
                  key={`gx-${i}`}
                  y1={padT}
                  y2={height - padB}
                  x1={xx}
                  x2={xx}
                  stroke={gridStroke2}
                />
              );
            })}

            {/* Axes */}
            <line x1={padL} x2={padL} y1={padT} y2={height - padB} stroke={axisStroke} />
            <line x1={padL} x2={width - padR} y1={height - padB} y2={height - padB} stroke={axisStroke} />

            {/* Y labels */}
            <text x={8} y={padT + 12} fontSize={11} fill="rgba(255,255,255,0.70)">
              {vMax.toFixed(2)}
            </text>
            <text x={8} y={height - padB} fontSize={11} fill="rgba(255,255,255,0.70)">
              {vMin.toFixed(2)}
            </text>

            {/* Lines */}
            {chartSeries.map((pts, idx) => {
              const points = pts.map((p) => `${x(p.t)},${y(p.v)}`).join(' ');
              return (
                <polyline
                  key={`s-${idx}`}
                  points={points}
                  fill="none"
                  stroke={lineColors[idx % lineColors.length]}
                  strokeWidth={2}
                  opacity={0.95}
                />
              );
            })}
          </>
        )}
      </svg>

      {/* Info card */}
      <div
        className={cx(
          styles.infoCard,
          css`
            background: ${infoCardBg};
            border: 1px solid ${infoCardBorder};
            color: ${theme.colors.text.primary};
          `
        )}
      >
        {options.showSeriesCount && (
          <div className={styles.row} data-testid="simple-panel-series-counter">
            <span className={styles.label}>Series count:</span>
            <span className={styles.value}>{data.series.length}</span>
          </div>
        )}

        <div
          className={css`
            margin-top: 6px;
            display: grid;
            gap: 4px;
          `}
        >
          {latestBySeries.slice(0, 4).map((s, idx) => (
            <div key={`${s.name}-${idx}`} className={styles.row}>
              <span className={styles.value}>{s.name}:</span>
              <span className={styles.label}>{typeof s.value === 'number' ? s.value : 'N/A'}</span>
              {s.time ? (
                <span className={styles.label} style={{ marginLeft: 6 }}>
                  ({new Date(s.time).toLocaleString()})
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div className={styles.row} style={{ marginTop: 6 }}>
          <span className={styles.label}>Text option:</span>
          <span className={styles.value}>{options.text}</span>
        </div>

        {options.showSignature && (
          <div className={styles.signature}>
            {options.signatureText || 'Developed by Zeynep Kıraç'}
          </div>
        )}
      </div>
    </div>
  );
};
"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  commonChartConfig,
  createMonthsTickFormatter,
  useChartMargin,
} from "./chart-utils";
import { StyledTooltip } from "./base-charts";

interface RunwayHistogramData {
  month: string;
  runwayMonths: number;
}

interface RunwayHistogramChartProps {
  data: RunwayHistogramData[];
  height?: number;
  className?: string;
  currency?: string;
  locale?: string;
}

// Custom formatter for runway histogram tooltip
const runwayHistogramTooltipFormatter = (
  value: any,
  name: string,
): [string, string] => {
  const formattedValue = `${value.toFixed(1)} months`;
  const displayName = "Runway";
  return [formattedValue, displayName];
};

export function RunwayHistogramChart({
  data,
  height = 320,
  className = "",
  currency = "USD",
  locale,
}: RunwayHistogramChartProps) {
  const tickFormatter = createMonthsTickFormatter();
  const safeData = data ?? [];
  const { marginLeft } = useChartMargin(safeData, "runwayMonths", tickFormatter);

  const chartContent = (
    <div className={`w-full ${className}`}>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%" debounce={1}>
          <ComposedChart
            data={data}
            margin={{
              top: 6,
              right: 6,
              left: -marginLeft,
              bottom: 6,
            }}
          >
            <defs>
              <linearGradient
                id="runwayHistogramGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="hsl(var(--foreground))"
                  stopOpacity={0.85}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(var(--foreground))"
                  stopOpacity={0.2}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--chart-grid-stroke)"
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--chart-axis-text)",
                fontSize: 10,
                fontFamily: commonChartConfig.fontFamily,
              }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--chart-axis-text)",
                fontSize: 10,
                fontFamily: commonChartConfig.fontFamily,
              }}
              tickFormatter={tickFormatter}
              domain={[0, "dataMax"]}
            />

            <Tooltip
              content={
                <StyledTooltip
                  formatter={(value: any, name: string) =>
                    runwayHistogramTooltipFormatter(value, name)
                  }
                />
              }
              wrapperStyle={{ zIndex: 9999 }}
            />

            <Bar
              dataKey="runwayMonths"
              fill="url(#runwayHistogramGradient)"
              radius={[2, 2, 0, 0]}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  return chartContent;
}

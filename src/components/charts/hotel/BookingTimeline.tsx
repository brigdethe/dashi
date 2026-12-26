import { useMemo } from 'react';
import type { ChartConfiguration, Plugin } from 'chart.js';
import { CHART_FONT, ChartCanvas, ChartLegend, tooltipStyle, type ChartInk } from './ChartCanvas';

export interface TimelineBooking {
  id: string;
  name: string;
  room: string;
  dates: string;
  /** First night, as YYYY-MM-DD. */
  start: string;
  nights: number;
  stage: string;
  source: string;
}

interface Bar {
  x: [number, number];
  y: string;
  booking: TimelineBooking;
}

const DAY = 86_400_000;
const CHECK_IN = 14 / 24;
const CHECK_OUT = 12 / 24;

/** Kwame Boakye -> Kwame B. */
const shortName = (name: string) => name.replace(/ (\S)\S*$/, ' $1.');

const STAGES = ['Checked in', 'Late', 'Confirmed', 'Pending'] as const;

export function BookingTimeline({ bookings, rooms, now }: { bookings: TimelineBooking[]; rooms: string[]; now: string }) {
  const config = useMemo(() => {
    const first = Math.min(...bookings.map((booking) => Date.parse(booking.start)));
    const dayOf = (iso: string) => (Date.parse(iso) - first) / DAY;
    const nowAt = dayOf(`${now}Z`);
    const endOf = (booking: TimelineBooking) => dayOf(booking.start) + booking.nights + CHECK_OUT;
    // Still in the room after check-out time.
    const isLate = (booking: TimelineBooking) => booking.stage === 'Checked in' && endOf(booking) < nowAt;
    const stageOf = (booking: TimelineBooking) => (isLate(booking) ? 'Late' : booking.stage);
    const lastDay = Math.max(...bookings.map((booking) => dayOf(booking.start) + booking.nights)) + 1;

    return (ink: ChartInk): ChartConfiguration<'bar', Bar[]> => {
      const fills = { 'Checked in': ink.main, Late: ink.amber, Confirmed: ink.pale, Pending: ink.surface };
      const inks = { 'Checked in': '#ffffff', Late: '#111111', Confirmed: ink.onPale, Pending: ink.text };

      const drawNames: Plugin<'bar'> = {
        id: 'names',
        afterDatasetsDraw(chart) {
          const { ctx } = chart;
          ctx.save();
          ctx.font = `500 11px ${CHART_FONT}`;
          ctx.textBaseline = 'middle';
          chart.data.datasets.forEach((dataset, index) => {
            chart.getDatasetMeta(index).data.forEach((element, item) => {
              const { x, base, y, height } = element.getProps(['x', 'base', 'y', 'height'] as never, true) as unknown as Record<string, number>;
              const left = Math.min(x, base);
              ctx.save();
              ctx.beginPath();
              ctx.rect(left, y - height / 2, Math.abs(x - base) - 4, height);
              ctx.clip();
              ctx.fillStyle = inks[STAGES[index]];
              ctx.fillText(shortName((dataset.data[item] as unknown as Bar).booking.name), left + 7, y + 0.5);
              ctx.restore();
            });
          });
          ctx.restore();
        },
        // Drawn first, so it passes behind the names.
        beforeDatasetsDraw(chart) {
          const { ctx, chartArea, scales } = chart;
          const nowX = scales.x.getPixelForValue(nowAt);
          ctx.save();
          ctx.strokeStyle = ink.red;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(nowX, chartArea.top);
          ctx.lineTo(nowX, chartArea.bottom);
          ctx.stroke();
          ctx.restore();
        },
      };

      return {
        type: 'bar',
        data: {
          labels: rooms,
          datasets: STAGES.map((stage) => ({
            label: stage,
            data: bookings
              .filter((booking) => stageOf(booking) === stage)
              .map((booking) => ({
                x: [dayOf(booking.start) + CHECK_IN, Math.max(endOf(booking), isLate(booking) ? nowAt : 0)],
                y: booking.room,
                booking,
              })),
            backgroundColor: fills[stage],
            borderColor: ink.main,
            borderWidth: stage === 'Checked in' || stage === 'Late' ? 0 : 1,
            borderSkipped: false,
            borderRadius: 7,
            grouped: false,
            barThickness: 21,
          })),
        },
        options: {
          indexAxis: 'y',
          scales: {
            x: {
              type: 'linear',
              position: 'top',
              min: 0,
              max: lastDay,
              grid: { color: ink.grid, drawTicks: false },
              border: { display: false },
              ticks: {
                stepSize: 1,
                align: 'start',
                autoSkip: false,
                maxRotation: 0,
                color: ink.muted,
                font: { family: CHART_FONT, size: 11 },
                callback(value) {
                  if (Number(value) >= lastDay) return '';
                  const date = new Date(first + Number(value) * DAY);
                  const day = date.getUTCDate();
                  return this.chart.width < 560 ? String(day) : `${date.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })} ${day}`;
                },
              },
            },
            y: {
              grid: { color: ink.grid, drawTicks: false },
              border: { display: false },
              ticks: { autoSkip: false, color: ink.text, padding: 8, font: { family: CHART_FONT, size: 12, weight: 500 } },
            },
          },
          plugins: {
            tooltip: {
              ...tooltipStyle(ink),
              callbacks: {
                title: (items) => (items[0].raw as Bar).booking.name,
                label: (item) => {
                  const { booking } = item.raw as Bar;
                  return [`Room ${booking.room}, ${booking.dates}`, `${isLate(booking) ? 'Past check-out' : booking.stage}, booked by ${booking.source.toLowerCase()}`];
                },
              },
            },
          },
        },
        plugins: [drawNames],
      };
    };
  }, [bookings, rooms, now]);

  return (
    <>
      <ChartLegend items={[{ label: 'Checked in', swatch: 'main' }, { label: 'Late', swatch: 'amber' }, { label: 'Confirmed', swatch: 'pale' }, { label: 'Pending', swatch: 'outline' }, { label: 'Time now', swatch: 'now' }]} />
      <ChartCanvas
        label={`Bookings by room. ${bookings.map((booking) => `Room ${booking.room}: ${booking.name}, ${booking.dates}, ${booking.stage.toLowerCase()}`).join('. ')}.`}
        height={rooms.length * 30 + 28}
        config={config as never}
      />
    </>
  );
}

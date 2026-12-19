"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { decimalInput, estimateFee, feeDifference } from "@/lib/fee-comparison";
import { exchangeIds, exchanges, type ExchangeId } from "@/lib/exchanges";
import { t, locale, type Lang } from "@/lib/i18n";
import { trackAction } from "./ReferralTracker";
import ExchangeBrand from "./ExchangeBrand";
import { labels } from "./FeeComparisonLabels";
import styles from "./FeeComparison.module.css";

type Pair = readonly [ExchangeId, ExchangeId];
type Rates = Partial<Record<ExchangeId, string>>;
const initialPair: Pair = ["okx", "binance"];
// These are worksheet examples, independent of published fee tiers or rebates.
const examples: Rates = { okx: "0.08", binance: "0.10" };

function valueSize(value: string) {
  const n = value.replace(/[\u200e\u200f]/g, "").length;
  if (n > 13) return "large";
  if (n > 9) return "medium";
  if (n > 6) return "small";
}

export default function FeeComparison({ lang, ids }: { lang: Lang; ids?: Pair }) {
  const words = labels[lang];
  const [selection, setSelection] = useState<Pair>(initialPair);
  const pair = ids ?? selection;
  const [amount, setAmount] = useState("10000");
  const [editingAmount, setEditingAmount] = useState(false);
  const [rates, setRates] = useState<Rates>({});
  const completed = useRef(false);

  const intl = locale[lang].intl;
  const numbers = new Intl.NumberFormat(intl, { useGrouping: true });
  const decimal = numbers.formatToParts(1.5).find((p) => p.type === "decimal")!.value;
  const currency = { style: "currency", currency: "USD", currencyDisplay: "narrowSymbol" } as const;
  const money = new Intl.NumberFormat(intl, currency);
  const shortMoney = new Intl.NumberFormat(intl, { ...currency, minimumFractionDigits: 0 });
  const volume = decimalInput(amount, "volume", decimal);
  const [whole, fraction] = (volume ?? "").split(".");
  const displayAmount = editingAmount || !volume
    ? amount
    : numbers.format(Number(whole)) + (fraction ? decimal + fraction : "");
  const rows = pair.map((id) => {
    const sample = rates[id] === undefined && examples[id] !== undefined;
    const input = rates[id] ?? examples[id]?.replace(".", decimal) ?? "";
    const rate = decimalInput(input, "rate", decimal);
    const fee = estimateFee(volume ?? "", rate ?? "");
    return { id, name: exchanges[id].name, sample, input, rate, fee };
  });
  const samples = rows.filter((row) => row.sample);
  const difference = feeDifference(volume ?? "", rows.map((row) => row.rate ?? ""));
  const result = difference === null ? "—" : money.format(difference);
  const maxFee = Math.max(...rows.map(({ fee }) => fee ?? 0));
  const invalid = (volume === null && !!amount.trim()) ||
    rows.some(({ rate, input }) => rate === null && !!input.trim());

  const userComparison = samples.length === 0 && Number(volume) > 0 && difference !== null;
  const pairKey = pair.join("_");
  useEffect(() => {
    if (completed.current || !userComparison) return;
    const timeout = window.setTimeout(() => {
      completed.current = trackAction("fee_compare_complete", pairKey, "calculator", lang);
    }, 350);
    return () => window.clearTimeout(timeout);
  }, [amount, rates, userComparison, pairKey, lang]);

  function reset() {
    setSelection(initialPair);
    setAmount("10000");
    setRates({});
    completed.current = false;
  }

  return (
    <section className={styles.calculator} id="calculator" aria-label={t(lang, "calc")}>
      <div className={styles.surface}>
        <div className={styles.toolbar}>
          <label htmlFor="compare-volume" className={styles.label}>{words.volume}</label>
          <div className={styles.amount} dir="ltr">
            <span aria-hidden="true">$</span>
            <input
              id="compare-volume"
              inputMode="decimal"
              autoComplete="off"
              value={displayAmount}
              placeholder="0"
              aria-invalid={volume === null && !!amount.trim()}
              aria-describedby="volume-currency calculator-note"
              onFocus={() => setEditingAmount(true)}
              onBlur={() => {
                if (volume !== null) setAmount(volume.replace(".", decimal));
                setEditingAmount(false);
              }}
              onChange={(event) => setAmount(event.target.value)}
            />
            <span id="volume-currency">USD</span>
          </div>
          <span className={styles.sample}>
            {samples.length === 2 ? words.examples : samples.length === 1
              ? <>{words.sample} · <bdi>{samples[0].name}</bdi></> : words.entered}
          </span>
          <button type="button" id="reset-comparison" className={styles.reset} onClick={reset} title={words.reset} aria-label={words.reset}>
            <RotateCcw aria-hidden="true" strokeWidth={1.65} />
            <span>{words.reset}</span>
          </button>
        </div>

        <div className={styles.main}>
          <div className={styles.table}>
            <div className={styles.columns} aria-hidden="true">
              <span>{words.exchange}</span>
              <span>{words.rate}</span>
              <span>{words.fee}</span>
            </div>
            {rows.map(({ id, name, input, rate, fee, sample }, index) => {
              const cost = fee === null ? "—" : money.format(fee);
              const other = pair[1 - index];
              return (
                <div className={styles.row} key={index}>
                  <div className={styles.brand}>
                    <ExchangeBrand id={id} />
                    {!ids && (
                      <>
                        <ChevronDown aria-hidden="true" strokeWidth={1.8} />
                        <select
                          id={`exchange-${index + 1}`}
                          aria-label={`${words.exchange} ${index + 1}`}
                          value={id}
                          onChange={(event) => {
                            const next = event.target.value as ExchangeId;
                            if (next === other) return;
                            setSelection(index === 0 ? [next, other] : [other, next]);
                          }}
                        >
                          {exchangeIds.map((choice) => (
                            <option key={choice} value={choice} disabled={choice === other}>{exchanges[choice].name}</option>
                          ))}
                        </select>
                      </>
                    )}
                  </div>
                  <label className={styles.rate} dir="ltr">
                    <input
                      id={`rate-${id}`}
                      inputMode="decimal"
                      autoComplete="off"
                      aria-label={`${name} ${words.rate} (%)`}
                      aria-invalid={rate === null && !!input.trim()}
                      aria-describedby="calculator-note"
                      value={input}
                      placeholder="—"
                      data-example={sample || undefined}
                      style={{ width: `${Math.max(1.6, input.length)}ch` }}
                      onChange={(event) => {
                        const next = event.target.value.trim().replace(/[%٪％]$/, "").trimEnd();
                        setRates({ ...rates, [id]: next });
                      }}
                    />
                    <span aria-hidden="true">%</span>
                  </label>
                  <output
                    className={styles.fee}
                    id={`fee-${id}`}
                    htmlFor={`compare-volume rate-${id}`}
                    aria-label={`${name} ${words.fee}`}
                    data-size={valueSize(cost)}
                  ><bdi>{cost}</bdi></output>
                </div>
              );
            })}
          </div>

          <div className={styles.summary}>
            <span id="difference-label">{words.difference}</span>
            <output id="fee-difference" className={styles.difference} aria-labelledby="difference-label" data-size={valueSize(result)}>
              <bdi>{result}</bdi>
            </output>
            <div className={styles.bars} aria-hidden="true">
              {rows.map(({ id, name, fee }) => (
                <div key={id}>
                  <div className={styles.caption}>
                    <bdi>{name}</bdi>
                    <bdi>{fee === null ? "—" : shortMoney.format(fee)}</bdi>
                  </div>
                  <progress
                    className={styles.bar}
                    max="1"
                    value={difference === null || !maxFee ? 0 : (fee ?? 0) / maxFee}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p id="calculator-note" className={styles.note} aria-live="polite" data-error={invalid}>
        {invalid ? t(lang, "invalid") : samples.length ? words.note : words.customNote}
      </p>
    </section>
  );
}

import { exchanges, type ExchangeId } from "@/lib/exchanges";

// The wordmark is also the accessible name. The symbol is decorative.
export default function ExchangeBrand({ id }: { id: ExchangeId }) {
  const exchange = exchanges[id];
  return (
    <bdi dir="ltr" translate="no" className={`exchange-name name-${id}`}>
      {id === "binance" && <span aria-hidden="true" className="binance-mark" />}
      {id === "backpack" && <span aria-hidden="true" className="backpack-mark">{exchange.mark}</span>}
      {exchange.name}
    </bdi>
  );
}

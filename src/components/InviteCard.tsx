import Link from "next/link";
import ExchangeLink from "./ExchangeLink";
import ExchangeBrand from "./ExchangeBrand";
import CopyCode from "./CopyCode";
import { exchanges } from "@/lib/exchanges";
import {
  registrationEnabled,
  inviteOrder,
  invites,
  type InviteId,
  type Placement,
} from "@/lib/invites";
import { t, type Lang } from "@/lib/i18n";

const benefitKey = {
  backpack: "benefitBackpack",
  binance: "benefitBinance",
  okx: "benefitOkx",
} as const;

export function InviteCard({
  lang,
  id,
  placement,
  detailHref,
  detailLabel,
  single = false,
}: {
  lang: Lang;
  id: InviteId;
  placement: Placement;
  detailHref: string;
  detailLabel: string;
  single?: boolean;
}) {
  const invite = invites[id];
  const exchange = exchanges[id];
  return (
    <article
      className={single ? "invite-card invite-card-single" : "invite-card"}
    >
      <div className="invite-card-top">
        <h2><ExchangeBrand id={id} /></h2>
      </div>
      <p className="invite-benefit">{t(lang, benefitKey[id])}</p>
      <div className="invite-code-row">
        <span className="invite-code-label">{t(lang, "inviteCode")}</span>
        <code dir="ltr" translate="no">{invite.code}</code>
        <CopyCode
          exchange={id}
          placement={placement}
          language={lang}
          code={invite.code}
          copyLabel={t(lang, "copy")}
          copiedLabel={t(lang, "copied")}
          name={exchange.name}
        />
      </div>
      <div className="invite-actions">
        {(!single || registrationEnabled(id)) && (
          <ExchangeLink lang={lang} id={id} placement={placement} />
        )}
        <Link className="plain-link" href={detailHref}>
          {detailLabel}
        </Link>
      </div>
    </article>
  );
}

export function InviteCards({
  lang,
  placement,
  ids = inviteOrder,
}: {
  lang: Lang;
  placement: Placement;
  ids?: readonly InviteId[];
}) {
  return (
    <div
      className={
        ids.length === 2 ? "invite-grid invite-grid-pair" : "invite-grid"
      }
    >
      {ids.map((id) => (
        <InviteCard
          key={id}
          lang={lang}
          id={id}
          placement={placement}
          detailHref={`/${lang}/exchanges/${id}`}
          detailLabel={t(lang, "details")}
        />
      ))}
    </div>
  );
}

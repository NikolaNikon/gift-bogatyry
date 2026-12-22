import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";
import { CONTACTS, LEGAL } from "@/lib/site";

const TITLE = "Реквизиты и контакты";
const DESCRIPTION =
  "Реквизиты продавца подарочных сертификатов Чистопар — ИП Хабарова Е.В. (ИНН 638300489720, ОГРНИП 323237500496778) и организатора услуг бани «Три Богатыря».";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/requisites" },
  openGraph: { title: `${TITLE} | Три Богатыря`, description: DESCRIPTION, url: "/requisites" },
};

const { seller, bathOperator } = LEGAL;
const { mainBath: MB, secondBath: SB } = CONTACTS;

export default function RequisitesPage() {
  return (
    <LegalShell title={TITLE}>
      <h2>Продавец подарочных сертификатов</h2>
      <dl className="req">
        <dt>Наименование</dt>
        <dd>{seller.full}</dd>
        <dt>ИНН</dt>
        <dd>{seller.inn}</dd>
        <dt>ОГРНИП</dt>
        <dd>
          {seller.ogrnip} (запись внесена {seller.ogrnipDate})
        </dd>
        <dt>Юридический адрес</dt>
        <dd>{seller.address}</dd>
        <dt>Телефон</dt>
        <dd>
          <a href={seller.phoneHref}>{seller.phone}</a>
        </dd>
        <dt>E-mail</dt>
        <dd>
          <a href={`mailto:${seller.email}`}>{seller.email}</a>, <a href={`mailto:${CONTACTS.brand.email}`}>{CONTACTS.brand.email}</a>
        </dd>
      </dl>

      <h2>Услуги в бане «Три Богатыря» (Краснодар)</h2>
      <p>
        Сертификат принимается в мужской общественной бане «Три Богатыря» по адресу: {MB.postalCode}, {MB.city},{" "}
        {MB.street}. Услуги оказывает:
      </p>
      <dl className="req">
        <dt>Наименование</dt>
        <dd>{bathOperator.full}</dd>
        <dt>ИНН</dt>
        <dd>{bathOperator.inn}</dd>
        <dt>ОГРНИП</dt>
        <dd>{bathOperator.ogrnip}</dd>
        <dt>Адрес</dt>
        <dd>{bathOperator.address}</dd>
        <dt>Телефон бани</dt>
        <dd>
          <a href={MB.phoneHref}>{MB.phone}</a>
        </dd>
        <dt>E-mail</dt>
        <dd>
          <a href={`mailto:${bathOperator.email}`}>{bathOperator.email}</a>
        </dd>
      </dl>

      <h2>Услуги в «Тимашевских банях. Чистопар»</h2>
      <p>
        Сертификат принимается также в «Тимашевских банях. Чистопар»: {SB.postalCode}, {SB.city}, {SB.street}. Телефон:{" "}
        <a href={SB.phoneHref}>{SB.phone}</a>, часы работы {SB.opens}–{SB.closes}.
      </p>

      <h2>Приём платежей</h2>
      <p>
        Оплата сертификатов проходит через сервис ЮKassa. Данные банковской карты обрабатываются на стороне ЮKassa и не
        передаются продавцу.
      </p>

      <p>
        Условия покупки — в <a href="/oferta">публичной оферте</a>. Поддержка покупателей:{" "}
        <a href={seller.phoneHref}>{seller.phone}</a>, <a href={`mailto:${CONTACTS.brand.email}`}>{CONTACTS.brand.email}</a>.
      </p>
    </LegalShell>
  );
}

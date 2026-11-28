import type { LoaderFunctionArgs } from "react-router";
import { data, redirect, Form, useLoaderData } from "react-router";

import { login } from "../../shopify.server";

import { hasBackendConfiguration } from "../../supabase.server";

import styles from "./styles.module.css";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  if (!hasBackendConfiguration()) {
    return data(
      { available: false, showForm: false },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { available: true, showForm: Boolean(login) };
};

export default function App() {
  const { available, showForm } = useLoaderData<typeof loader>();
  if (!available) {
    return (
      <main className={styles.index}>
        <div className={styles.content}>
          <h1 className={styles.heading}>Ecom Integrator</h1>
          <p className={styles.text}>Store connections are temporarily unavailable. Please try again later.</p>
        </div>
      </main>
    );
  }

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <h1 className={styles.heading}>ecom-integrator</h1>
        <p className={styles.text}>
          Connect your Shopify store to external marketplaces and keep orders,
          inventory, and analytics in sync — automatically.
        </p>
        {showForm && (
          <Form className={styles.form} method="post" action="/auth/login">
            <label className={styles.label}>
              <span>Shop domain</span>
              <input className={styles.input} type="text" name="shop" />
              <span>e.g: my-shop-domain.myshopify.com</span>
            </label>
            <button className={styles.button} type="submit">
              Log in
            </button>
          </Form>
        )}
        <ul className={styles.list}>
          <li>
            <strong>Marketplace connectors</strong>. Link Amazon, Flipkart, and
            other channels to a single Shopify-embedded control panel.
          </li>
          <li>
            <strong>Order &amp; inventory sync</strong>. Keep stock and orders
            consistent across every connected sales channel.
          </li>
          <li>
            <strong>Analytics &amp; automation</strong>. Unified reporting and
            automated workflows across your marketplaces.
          </li>
        </ul>
      </div>
    </div>
  );
}

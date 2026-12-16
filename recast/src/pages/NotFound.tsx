import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button } from '../components/ui';
import { PotArt } from '../components/Illustrations';

export default function NotFound() {
  usePageWorld('dark');
  return (
    <Page title="Not found · RECAST">
      <section className="world-dark grid min-h-[100svh] place-items-center pt-24">
        <div className="wrap text-center">
          <PotArt dark state="plain" className="mx-auto w-64 opacity-60" />
          <h1 className="display t-h1 mt-8">This page has been recast.</h1>
          <p className="lede text-aluminium mt-4">We couldn’t find what you were looking for.</p>
          <div className="mt-8"><Button to="/">Back home</Button></div>
        </div>
      </section>
    </Page>
  );
}

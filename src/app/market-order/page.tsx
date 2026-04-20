import MarketOrderScreen from './components/MarketOrderScreen';

export default function MarketOrderPage() {
  return (
    <main className="bg-white flex flex-col overflow-hidden mx-auto" style={{ width: 360, height: '100dvh' }}>
      <MarketOrderScreen />
    </main>
  );
}

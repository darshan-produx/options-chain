import MarketOrderScreen from './components/MarketOrderScreen';

export default function MarketOrderPage() {
  return (
    <main className="h-screen bg-white flex flex-col overflow-hidden mx-auto" style={{ width: 360 }}>
      <MarketOrderScreen />
    </main>
  );
}

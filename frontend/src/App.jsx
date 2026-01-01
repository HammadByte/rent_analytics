import { Building2, Calculator, Sparkles } from 'lucide-react';
import Search from './Components/Search';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 md:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Apartment Rent Calculator
            </h1>
          </div>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl">
            Find precise rental insights for any apartment. Search by ID or address to get detailed rent per square foot analysis.
          </p>
        </header>

        {/* Main Content */}
        <main className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="p-6 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <Calculator className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-800">
                Search & Analyze
              </h2>
            </div>
            
            <Search />
            
            
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Apartment Rent Calculator. All data is updated daily.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
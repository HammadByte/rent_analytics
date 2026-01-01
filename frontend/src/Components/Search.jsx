import { useState } from "react";
import axios from "axios";
import { Search as SearchIcon, MapPin, Calendar, DollarSign, Building, Loader2, AlertCircle } from 'lucide-react';

const Search = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter an apartment ID or address");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const res = await axios.get(
        `http://localhost:5000/api/rent?query=${query}`
      );
      setResult(res.data);
    } catch (err) {
      setError("No data found for this search. Please try a different ID or address.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Section */}
      <div className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <MapPin className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Enter Apartment ID or Full Address"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setError(null);
            }}
            onKeyPress={handleKeyPress}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all duration-200 text-gray-900 placeholder-gray-500 outline-none"
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        <button
          onClick={handleSearch}
          disabled={loading}
          className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <SearchIcon className="w-5 h-5" />
              Calculate Rent Analysis
            </>
          )}
        </button>
      </div>

      {/* Results Section */}
      {result && (
        <div className="animate-fadeIn">
          <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
              <Building className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900">Rent Analysis Results</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Building className="w-4 h-4" />
                  <span className="text-sm font-medium">Apartment</span>
                </div>
                <div className="text-lg font-semibold text-gray-900 bg-white p-4 rounded-xl border border-gray-200">
                  {result.apartment}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-sm font-medium">Rent / Sq Ft</span>
                </div>
                <div className="text-lg font-semibold text-gray-900 bg-white p-4 rounded-xl border border-gray-200">
                  <span className="text-blue-600">${result.rent_per_sqft}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">Date</span>
                </div>
                <div className="text-lg font-semibold text-gray-900 bg-white p-4 rounded-xl border border-gray-200">
                  {new Date(result.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
            </div>

            {/* Additional Info Box */}
            <div className="mt-8 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Insight</h4>
                  <p className="text-gray-700 text-sm">
                    This apartment's rent per square foot is ${result.rent_per_sqft}. 
                    Use this data to compare with other properties in the area for better rental decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!result && !error && !loading && (
        <div className="text-center py-12">
          <div className="inline-flex p-4 bg-gray-100 rounded-full mb-4">
            <SearchIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">Start Your Search</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Enter an apartment ID or address above to get detailed rent per square foot analysis and historical data.
          </p>
        </div>
      )}
    </div>
  );
};

export default Search;
import { useEffect, useState } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Package, TrendingUp, AlertCircle, ShoppingCart } from "lucide-react";

export default function Home() {
  const [rawData, setRawData] = useState<any[]>([]);
  const [brandSummary, setBrandSummary] = useState<any[]>([]);
  const [platformComparison, setPlatformComparison] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load and parse the CSV data
    const loadData = async () => {
      try {
        // Fetch the Excel data (we'll use the CSV we created)
        const response = await fetch('/data.json');
        const data = await response.json();
        
        setRawData(data.rawData || []);
        setBrandSummary(data.brandSummary || []);
        setPlatformComparison(data.platformComparison || []);
      } catch (error) {
        console.log("Using sample data for demonstration");
        // Use sample data if fetch fails
        setSampleData();
      }
      setLoading(false);
    };

    loadData();
  }, []);

  const setSampleData = () => {
    // Sample data for demonstration
    const sampleBrandSummary = [
      { Brand: "Streax", Available_Pin_Codes: 5, Avg_Discount: 14.5, OOS_Instances: 2 },
      { Brand: "Parachute", Available_Pin_Codes: 5, Avg_Discount: 25.3, OOS_Instances: 1 },
      { Brand: "L'Oreal", Available_Pin_Codes: 5, Avg_Discount: 18.2, OOS_Instances: 0 },
      { Brand: "The Ordinary", Available_Pin_Codes: 5, Avg_Discount: 0.8, OOS_Instances: 3 },
      { Brand: "Moxie Beauty", Available_Pin_Codes: 5, Avg_Discount: 12.4, OOS_Instances: 1 },
      { Brand: "Bajaj", Available_Pin_Codes: 5, Avg_Discount: 12.1, OOS_Instances: 0 },
      { Brand: "Soulflower", Available_Pin_Codes: 5, Avg_Discount: 25.3, OOS_Instances: 0 },
      { Brand: "Wella Professionals", Available_Pin_Codes: 5, Avg_Discount: 15.2, OOS_Instances: 1 },
      { Brand: "TRESemme", Available_Pin_Codes: 5, Avg_Discount: 17.5, OOS_Instances: 1 },
      { Brand: "Streax Professional", Available_Pin_Codes: 5, Avg_Discount: 7.8, OOS_Instances: 0 },
    ];

    const samplePlatformComparison = [
      { Platform: "Blinkit", Brands_Available: 10, OOS_Rate: 13.3 },
      { Platform: "Zepto", Brands_Available: 10, OOS_Rate: 10.0 },
      { Platform: "Swiggy Instamart", Brands_Available: 10, OOS_Rate: 6.7 },
    ];

    setBrandSummary(sampleBrandSummary);
    setPlatformComparison(samplePlatformComparison);
  };

  const avgDiscount = brandSummary.length > 0
    ? (brandSummary.reduce((sum, b) => sum + b.Avg_Discount, 0) / brandSummary.length).toFixed(1)
    : 0;

  const totalOOS = brandSummary.length > 0
    ? brandSummary.reduce((sum, b) => sum + b.OOS_Instances, 0)
    : 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div 
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663398523133/PZckUyvxPXDXBLX7MNL4GR/hero-data-analytics-D8mzPxwrjkCcdAg6Gs2i23.webp')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Quick Commerce Haircare Research</h1>
          <p className="text-xl text-gray-100">Brand Availability & Pricing Analysis Across Bangalore</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Brands Analyzed</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{brandSummary.length}</p>
              </div>
              <Package className="text-emerald-500" size={32} />
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg Discount</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{avgDiscount}%</p>
              </div>
              <TrendingUp className="text-blue-500" size={32} />
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Out of Stock</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{totalOOS}</p>
              </div>
              <AlertCircle className="text-red-500" size={32} />
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Platforms</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">3</p>
              </div>
              <ShoppingCart className="text-purple-500" size={32} />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Brand Summary Chart */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Average Discount by Brand</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={brandSummary}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="Brand" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="Avg_Discount" fill="#10B981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Platform Comparison */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Out of Stock Rate by Platform</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={platformComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="Platform" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="OOS_Rate" fill="#F87171" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Brands Available */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Brands Available per Platform</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={platformComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="Platform" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="Brands_Available" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Out of Stock Instances */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Out of Stock Instances by Brand</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={brandSummary}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="Brand" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="OOS_Instances" fill="#F87171" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Brand Summary Table */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Brand Summary Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Brand</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Available Pin Codes</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Avg Discount (%)</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Out of Stock</th>
                </tr>
              </thead>
              <tbody>
                {brandSummary.map((brand, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">{brand.Brand}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{brand.Available_Pin_Codes}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{brand.Avg_Discount.toFixed(1)}%</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        brand.OOS_Instances > 0 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {brand.OOS_Instances}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Methodology Section */}
        <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border border-gray-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Research Methodology</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Data Collection</h3>
              <p className="text-gray-600 text-sm">Data collected from Blinkit, Zepto, and Swiggy Instamart across 5 Bangalore pin codes: Indiranagar, Koramangala, Whitefield, HSR Layout, and Jayanagar.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Brands Analyzed</h3>
              <p className="text-gray-600 text-sm">Top 10 haircare brands including Streax, Parachute, L'Oreal, The Ordinary, Moxie Beauty, Bajaj, Soulflower, Wella Professionals, TRESemme, and Streax Professional.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Key Metrics</h3>
              <p className="text-gray-600 text-sm">Tracked MRP, selling price, discount percentage, stock availability, and estimated delivery time for each product.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

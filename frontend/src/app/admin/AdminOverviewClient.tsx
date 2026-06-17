"use client";

import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { FileText, CheckCircle, Clock, XCircle } from "lucide-react";

interface Application {
  id: string;
  status: string;
  created_at: string;
}

export default function AdminOverviewClient({ applications }: { applications: Application[] }) {
  // Calculate basic stats
  const total = applications.length;
  const pending = applications.filter(a => a.status === "Pending").length;
  const approved = applications.filter(a => a.status === "Approved").length;
  const rejected = applications.filter(a => a.status === "Rejected").length;

  // Process data for the chart (group by day for the last 7 days)
  const chartData = useMemo(() => {
    const data: Record<string, number> = {};
    
    // Initialize last 7 days with 0
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      data[dateStr] = 0;
    }

    // Count applications
    applications.forEach(app => {
      const dateStr = app.created_at.split('T')[0];
      if (data[dateStr] !== undefined) {
        data[dateStr]++;
      }
    });

    return Object.entries(data).map(([date, count]) => {
      // Format date nicely (e.g., "May 22")
      const d = new Date(date);
      const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return { date: formatted, count };
    });
  }, [applications]);

  return (
    <div className="flex flex-col gap-12 w-full">
      <h1 className="font-cormorant text-[40px] uppercase font-light tracking-[0.1em] text-white">
        Dashboard Overview
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#0a0a0a] border border-[#222] p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3 text-[#888]">
            <FileText size={18} />
            <span className="font-inter text-[10px] uppercase tracking-[0.2em]">Total Applications</span>
          </div>
          <span className="font-cormorant text-[40px] text-white">{total}</span>
        </div>
        
        <div className="bg-[#0a0a0a] border border-[#222] p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3 text-yellow-500">
            <Clock size={18} />
            <span className="font-inter text-[10px] uppercase tracking-[0.2em]">Pending Review</span>
          </div>
          <span className="font-cormorant text-[40px] text-yellow-500">{pending}</span>
        </div>

        <div className="bg-[#0a0a0a] border border-[#222] p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3 text-green-500">
            <CheckCircle size={18} />
            <span className="font-inter text-[10px] uppercase tracking-[0.2em]">Approved</span>
          </div>
          <span className="font-cormorant text-[40px] text-green-500">{approved}</span>
        </div>

        <div className="bg-[#0a0a0a] border border-[#222] p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3 text-red-500">
            <XCircle size={18} />
            <span className="font-inter text-[10px] uppercase tracking-[0.2em]">Rejected</span>
          </div>
          <span className="font-cormorant text-[40px] text-red-500">{rejected}</span>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-[#0a0a0a] border border-[#222] p-8 mt-8">
        <h2 className="font-cormorant text-[24px] uppercase tracking-[0.1em] text-white mb-8">
          Application Trends (Last 7 Days)
        </h2>
        
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#666" 
                tick={{ fill: '#888', fontSize: 12, fontFamily: 'Inter' }} 
                axisLine={false}
                tickLine={false}
                dy={10}
              />
              <YAxis 
                stroke="#666" 
                tick={{ fill: '#888', fontSize: 12, fontFamily: 'Inter' }} 
                axisLine={false}
                tickLine={false}
                dx={-10}
                allowDecimals={false}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }}
                itemStyle={{ color: '#d4af37' }}
              />
              <Line 
                type="monotone" 
                dataKey="count" 
                name="Applications"
                stroke="#d4af37" 
                strokeWidth={2}
                dot={{ r: 4, fill: '#000', stroke: '#d4af37', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#d4af37' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

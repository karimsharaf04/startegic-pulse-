import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { CATEGORIES } from '../data';
import { formatCurrency } from '../lib/utils';

const COLORS = {
  Strategic: '#005696', // OC Blue
  Leverage: '#10b981',  // Green
  Bottleneck: '#f36c21', // OC Orange
  Routine: '#94a3b8',    // Slate
};

export default function StrategicFingerprint({ onCategoryClick }: { onCategoryClick: (id: string) => void }) {
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 20 }}>
          <XAxis 
            type="number" 
            dataKey="supplierPower" 
            name="Supplier Power" 
            label={{ value: 'Supplier Power', position: 'bottom', offset: 20 }}
            domain={[0, 100]}
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            type="number" 
            dataKey="buyerPower" 
            name="Buyer Power" 
            label={{ value: 'Buyer Power', angle: -90, position: 'left', offset: 10 }}
            domain={[0, 100]}
            tick={{ fontSize: 12 }}
          />
          <ZAxis type="number" dataKey="spend" range={[400, 4000]} name="Spend" />
          
          <Tooltip 
            cursor={{ strokeDasharray: '3 3' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="glass-morphism p-3 rounded-lg shadow-xl border border-slate-200">
                    <p className="font-bold text-oc-blue mb-1">{data.name}</p>
                    <div className="space-y-1 text-xs">
                      <p><span className="text-slate-500">Spend:</span> {formatCurrency(data.spend)}</p>
                      <p><span className="text-slate-500">Quadrant:</span> <span className="font-medium" style={{ color: COLORS[data.quadrant as keyof typeof COLORS] }}>{data.quadrant}</span></p>
                      <p><span className="text-slate-500">Play:</span> {data.recommendedPlay}</p>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />

          <ReferenceLine x={50} stroke="#94a3b8" strokeDasharray="3 3" />
          <ReferenceLine y={50} stroke="#94a3b8" strokeDasharray="3 3" />

          {/* Quadrant Labels */}
          <text x="75%" y="25%" textAnchor="middle" fill="#00000020" fontSize="24" fontWeight="bold">STRATEGIC</text>
          <text x="25%" y="25%" textAnchor="middle" fill="#00000020" fontSize="24" fontWeight="bold">LEVERAGE</text>
          <text x="75%" y="75%" textAnchor="middle" fill="#00000020" fontSize="24" fontWeight="bold">BOTTLENECK</text>
          <text x="25%" y="75%" textAnchor="middle" fill="#00000020" fontSize="24" fontWeight="bold">ROUTINE</text>

          <Scatter 
            name="Categories" 
            data={CATEGORIES} 
            onClick={(data) => onCategoryClick(data.id)}
            className="cursor-pointer"
          >
            {CATEGORIES.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.quadrant]} fillOpacity={0.8} stroke={COLORS[entry.quadrant]} strokeWidth={2} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

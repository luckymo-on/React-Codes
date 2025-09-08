// src/Components/HealthPieChart.js
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Exercise', value: 40 },
  { name: 'Meditation', value: 20 },
  { name: 'Water Intake', value: 30 },
  { name: 'Sleep', value: 10 },
];

const COLORS = ['#FFA500', '#111111', '#FF8C00', '#333333']; // Orange and black variations

export default function Charts() {
  return (
    <div style={{ width: '100%', height: "100vh", backgroundColor: 'black', padding: "2rem", borderRadius: "1rem" }}>
      <h3 style={{ color: 'orange', textAlign: 'center' }}>Health Activity Breakdown</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
            <Pie
  data={data}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="50%"
  outerRadius={120}
  fill="#8884d8"
  label
  isAnimationActive={true}  // enables animation
  animationDuration={1000} // 1 second
  animationEasing="ease-out"
  
/>

          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const ProductivityChart = ({ dailyStats }) => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [productivityData, setProductivityData] = useState([]);

  useEffect(() => {
    processData();
  }, [dailyStats]);

  const processData = () => {
    const last7Days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toDateString();
      const stats = dailyStats[dateString] || { totalTime: 0, productiveTime: 0 };
      
      last7Days.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        productive: Math.round(stats.productiveTime / 3600 * 10) / 10,
        unproductive: Math.round((stats.totalTime - stats.productiveTime) / 3600 * 10) / 10,
        total: Math.round(stats.totalTime / 3600 * 10) / 10
      });
    }
    
    setWeeklyData(last7Days);
    
    // Calculate overall productivity
    let totalTime = 0;
    let totalProductive = 0;
    
    Object.values(dailyStats).forEach(day => {
      totalTime += day.totalTime;
      totalProductive += day.productiveTime;
    });
    
    setProductivityData([
      { name: 'Productive', value: totalProductive, color: '#4CAF50' },
      { name: 'Unproductive', value: totalTime - totalProductive, color: '#f44336' }
    ]);
  };

  const COLORS = ['#4CAF50', '#f44336'];

  return (
    <div className="productivity-chart">
      <h2>Productivity Analytics</h2>
      
      <div className="chart-container">
        <h3>Weekly Productivity Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="productive" stroke="#4CAF50" name="Productive Hours" />
            <Line type="monotone" dataKey="unproductive" stroke="#f44336" name="Unproductive Hours" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-container">
        <h3>Productivity Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={productivityData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {productivityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-container">
        <h3>Daily Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="productive" fill="#4CAF50" name="Productive Hours" />
            <Bar dataKey="unproductive" fill="#f44336" name="Unproductive Hours" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="insights">
        <h3>📊 Insights</h3>
        <ul>
          {weeklyData.length > 0 && (
            <>
              <li>
                Best day: {weeklyData.reduce((best, day) => 
                  day.productive > best.productive ? day : best
                ).day} with {Math.max(...weeklyData.map(d => d.productive))} productive hours
              </li>
              <li>
                Productivity efficiency: {
                  (productivityData[0]?.value / (productivityData[0]?.value + productivityData[1]?.value) * 100 || 0).toFixed(1)
                }%
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default ProductivityChart;
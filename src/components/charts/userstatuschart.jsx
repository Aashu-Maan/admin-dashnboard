import {ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend} from "recharts"
import "./userChart.css"
const COLORS = ["#5CFF5C", "#F4320B"]
export function UsersStatusChart({active, disabled}) {
    const data = [
        {name: "Active", value: active},
        {name: "Disabled", value: disabled}
    ]
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={170}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" label>
          {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]}/>
          ))}
 
      </Pie>
    <Legend />
    </PieChart>
    </ResponsiveContainer>
    </div>
  )
}
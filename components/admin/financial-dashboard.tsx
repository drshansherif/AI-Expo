'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { useOSState } from '@/hooks/useOSState'
import {
  calculateTicketRevenue,
  calculateBoothRevenue,
  calculateSponsorshipRevenue,
  formatCurrency,
} from '@/lib/calculations'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, DollarSign, Users, Zap } from 'lucide-react'

export function FinancialDashboard() {
  const { attendees, booths, sponsors, transactions } = useOSState()

  // Calculate revenues
  const ticketRevenue = calculateTicketRevenue(attendees)
  const boothRevenue = calculateBoothRevenue(booths)
  const sponsorRevenue = calculateSponsorshipRevenue(sponsors)
  const totalRevenue = ticketRevenue + boothRevenue + sponsorRevenue

  // TVL calculation (Total Value Locked)
  const tvl = totalRevenue * 3 // Simplified multiplier for demo

  // Chart data
  const revenueByType = [
    { name: 'Tickets', value: ticketRevenue, fill: '#00f3ff' },
    { name: 'Booths', value: boothRevenue, fill: '#7c3aed' },
    { name: 'Sponsors', value: sponsorRevenue, fill: '#06b6d4' },
  ]

  const transactionTrend = transactions.slice(-5).map((t, i) => ({
    name: `Day ${i + 1}`,
    revenue: Math.random() * 50000 + 20000,
    count: Math.floor(Math.random() * 50 + 10),
  }))

  const stats = [
    {
      label: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      icon: DollarSign,
      color: 'text-accent',
    },
    {
      label: 'Total Attendees',
      value: attendees.length.toString(),
      icon: Users,
      color: 'text-green-400',
    },
    {
      label: 'TVL',
      value: formatCurrency(tvl),
      icon: Zap,
      color: 'text-yellow-400',
    },
    {
      label: 'Active Booths',
      value: (booths.filter((b) => b.status !== 'available').length).toString(),
      icon: TrendingUp,
      color: 'text-blue-400',
    },
  ]

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="p-6 border-accent/30 glassmorphism space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground font-mono uppercase">
                    {stat.label}
                  </p>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <motion.p
                  className={`text-2xl font-bold ${stat.color} text-glow`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  {stat.value}
                </motion.p>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Revenue Distribution */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 border-accent/30 glassmorphism space-y-4">
            <h3 className="font-bold text-foreground">Revenue Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {revenueByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value as number)} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Transaction Trend */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-6 border-accent/30 glassmorphism space-y-4">
            <h3 className="font-bold text-foreground">Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={transactionTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 243, 255, 0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f1419', border: '1px solid #00f3ff' }}
                  formatter={(value) => formatCurrency(value as number)}
                />
                <Legend />
                <Bar
                  dataKey="revenue"
                  fill="#00f3ff"
                  name="Daily Revenue"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Revenue Breakdown Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="p-6 border-accent/30 glassmorphism space-y-4">
          <h3 className="font-bold text-foreground">Revenue Breakdown</h3>
          <div className="space-y-3">
            {[
              { label: 'Ticket Sales', value: ticketRevenue, percent: (ticketRevenue / totalRevenue) * 100 },
              { label: 'Booth Fees', value: boothRevenue, percent: (boothRevenue / totalRevenue) * 100 },
              { label: 'Sponsorships', value: sponsorRevenue, percent: (sponsorRevenue / totalRevenue) * 100 },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">{item.label}</span>
                  <span className="font-bold text-accent text-glow">
                    {formatCurrency(item.value)}
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percent}%` }}
                    transition={{ delay: 1, duration: 0.8 }}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-right">
                  {item.percent.toFixed(1)}%
                </p>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

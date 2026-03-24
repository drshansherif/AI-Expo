'use client'

import { motion } from 'framer-motion'
import { useOSState } from '@/hooks/useOSState'
import {
  calculateTicketRevenue,
  calculateBoothRevenue,
  calculateSponsorshipRevenue,
  formatCurrency,
} from '@/lib/calculations'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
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

  // Chart data - Revenue over time
  const timelineData = [
    { time: 'Mar 10', tickets: 0, booths: 0, sponsors: 150000 },
    { time: 'Mar 12', tickets: 0, booths: 0, sponsors: 215000 },
    { time: 'Mar 15', tickets: 599, booths: 5000, sponsors: 215000 },
    { time: 'Mar 18', tickets: 599, booths: 5005, sponsors: 215000 },
    { time: 'Mar 20', tickets: 798, booths: 5005, sponsors: 280000 },
    { time: 'Today', tickets: ticketRevenue, booths: boothRevenue, sponsors: sponsorRevenue },
  ]

  const revenueByType = [
    { name: 'Tickets', value: ticketRevenue, fill: '#00f3ff' },
    { name: 'Booths', value: boothRevenue, fill: '#7c3aed' },
    { name: 'Sponsors', value: sponsorRevenue, fill: '#06b6d4' },
  ]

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
      label: 'Booked Booths',
      value: booths.filter((b) => b.status !== 'available').length.toString(),
      icon: TrendingUp,
      color: 'text-blue-400',
    },
    {
      label: 'Sponsors',
      value: sponsors.length.toString(),
      icon: Zap,
      color: 'text-yellow-400',
    },
  ]

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Key Metrics */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={i}
              className="glassmorphism border border-accent/20 rounded-lg p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-muted-foreground font-mono uppercase">{stat.label}</p>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Revenue Timeline */}
        <motion.div
          className="lg:col-span-2 glassmorphism border border-accent/20 rounded-lg p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h4 className="font-bold text-foreground mb-4">Revenue Timeline</h4>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,243,255,0.1)" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f1419',
                  border: '1px solid rgba(0,243,255,0.3)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#f0f9ff' }}
                formatter={(value) => formatCurrency(value as number)}
              />
              <Legend />
              <Line type="monotone" dataKey="tickets" stroke="#00f3ff" strokeWidth={2} dot={{ fill: '#00f3ff' }} />
              <Line type="monotone" dataKey="booths" stroke="#7c3aed" strokeWidth={2} dot={{ fill: '#7c3aed' }} />
              <Line type="monotone" dataKey="sponsors" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue Breakdown */}
        <motion.div
          className="glassmorphism border border-accent/20 rounded-lg p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="font-bold text-foreground mb-4">Revenue Mix</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={revenueByType} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                {revenueByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f1419',
                  border: '1px solid rgba(0,243,255,0.3)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#f0f9ff' }}
                formatter={(value) => formatCurrency(value as number)}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-2 mt-4 text-sm">
            {revenueByType.map((item, i) => (
              <div key={i} className="flex justify-between items-center">
                <span className="text-muted-foreground flex items-center gap-2">
                  <div className="w-2 h-2 rounded" style={{ backgroundColor: item.fill }} />
                  {item.name}
                </span>
                <span className="font-semibold text-foreground">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Recent Transactions */}
      {transactions.length > 0 && (
        <motion.div
          className="glassmorphism border border-accent/20 rounded-lg p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <h4 className="font-bold text-foreground mb-4">Recent Transactions</h4>

          <div className="space-y-2">
            {transactions.slice(-10).reverse().map((transaction) => (
              <motion.div
                key={transaction.id}
                className="bg-card/50 border border-accent/10 rounded p-3 flex items-center justify-between"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="space-y-1 flex-1">
                  <p className="text-sm font-semibold text-foreground">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">{transaction.timestamp.toLocaleTimeString()}</p>
                </div>
                <span className="text-accent font-bold ml-4">{formatCurrency(transaction.amount)}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

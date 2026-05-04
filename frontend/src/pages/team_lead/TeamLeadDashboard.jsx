import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useTheme } from '../../context/ThemeContext';
import TicketCard from '../../components/TicketCard';
import TicketCreateModal from '../../components/TicketCreateModal';
import {
  BarChart3, Users, AlertTriangle, TrendingUp,
  CheckCircle2, XCircle, Search, PlusCircle,
  ShieldAlert, Settings, History, Flame
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { motion, AnimatePresence } from 'framer-motion';
import { showToast } from '../../components/NotificationToast';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const TeamLeadDashboard = () => {
  const { theme } = useTheme();
  const [summary, setSummary] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [agents, setAgents] = useState([]);
  const [autoAssign, setAutoAssign] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchAgent, setSearchAgent] = useState('');

  const fetchData = async () => {
    try {
      const [summaryRes, ticketsRes, agentsRes, settingsRes] = await Promise.all([
        api.get('analytics/summary/'),
        api.get('tickets/'),
        api.get('accounts/agents/'),
        api.get('settings/'),
      ]);
      setSummary(summaryRes.data);
      setTickets(ticketsRes.data);
      setAgents(agentsRes.data);
      const autoSetting = settingsRes.data.find(s => s.key === 'auto_assign');
      setAutoAssign(autoSetting ? autoSetting.value : false);
      setLoading(false);
    } catch (err) {
      console.error('Data sync failed', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleAutoAssign = async () => {
    try {
      await api.post('settings/toggle_auto_assign/', { value: !autoAssign });
      setAutoAssign(!autoAssign);
      if (!autoAssign) api.post('auto-assign/');
    } catch (err) {
      showToast.error('Settings update failed');
    }
  };

  const handleManualAssign = async (ticketId, agentId) => {
    try {
      await api.post(`tickets/${ticketId}/assign/`, { agent_id: agentId });
      fetchData();
    } catch (err) {
      showToast.error(err.response?.data?.error || 'Assignment failed');
    }
  };

  const handleReassignment = async (ticketId, action) => {
    try {
      await api.post(`tickets/${ticketId}/handle_reassignment/`, { action });
      fetchData();
    } catch (err) {
      showToast.error('Reassignment handling failed');
    }
  };

  // Chart colors read from CSS variables
  const cs = getComputedStyle(document.documentElement);
  const chartLine = cs.getPropertyValue('--chart-line').trim() || '#950606';
  const chartFill = cs.getPropertyValue('--chart-fill').trim() || 'rgba(149,6,6,0.1)';
  const chartGrid = cs.getPropertyValue('--chart-grid').trim() || '#2a2f2f';
  const chartTick = cs.getPropertyValue('--chart-tick').trim() || '#6b7280';

  const chartData = {
    labels: summary?.trend_data?.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })) || [],
    datasets: [{
      label: 'Alerts',
      data: summary?.trend_data?.map(d => d.count) || [],
      borderColor: chartLine,
      backgroundColor: chartFill,
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: chartLine,
      borderWidth: 2,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: theme === 'dark' ? '#1e293b' : '#1e293b',
        titleColor: '#94a3b8',
        bodyColor: '#f8fafc',
        padding: 12,
        cornerRadius: 12,
        displayColors: false
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: chartTick, font: { size: 11 } }
      },
      y: {
        grid: { color: chartGrid },
        ticks: { color: chartTick, font: { size: 11 } },
        beginAtZero: true
      }
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <div className="w-10 h-10 border-4 rounded-full animate-spin mx-auto mb-4" style={{ borderColor: 'var(--border)', borderTopColor: 'var(--primary)' }}></div>
        <p className="font-medium" style={{ color: 'var(--text-muted)' }}>Syncing intelligence...</p>
      </div>
    </div>
  );

  const newTickets = tickets.filter(t => t.status === 'NEW');
  const criticalTickets = tickets.filter(t => t.priority === 1 && t.status !== 'RESOLVED');
  const parkedTickets = tickets.filter(t => t.status === 'PARKED');
  const filteredAgents = summary?.agents_info?.filter(a =>
    (a.name || '').toLowerCase().includes(searchAgent.toLowerCase()) ||
    (a.username || '').toLowerCase().includes(searchAgent.toLowerCase())
  ) || [];

  return (
    <div className="space-y-6">
      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm transition-all"
          style={{ background: 'var(--primary)', boxShadow: '0 4px 16px var(--primary-glow)' }}
        >
          <PlusCircle size={18} /> Create Ticket
        </button>
      </div>

      {/* KPI Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ staggerChildren: 0.1, duration: 0.5 }}
      >
        <motion.div whileHover={{ scale: 1.02 }} className="kpi-card" style={{ borderTopColor: 'var(--kpi-1)' }}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp size={16} style={{ color: 'var(--text-muted)' }} />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--primary)' }}>Monthly</span>
          </div>
          <p className="text-3xl font-black" style={{ color: 'var(--text-primary)' }}>{summary?.total_month_alerts || 0}</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Total Alerts Generated</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="kpi-card" style={{ borderTopColor: 'var(--kpi-2)' }}>
          <div className="flex items-center justify-between mb-2">
            <Users size={16} style={{ color: 'var(--text-muted)' }} />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--secondary)' }}>Team</span>
          </div>
          <p className="text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
            {summary?.team_availability?.available || 0}/{summary?.team_availability?.total || 0}
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Active Agents</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="kpi-card" style={{ borderTopColor: 'var(--kpi-3)' }}>
          <div className="flex items-center justify-between mb-2">
            <Flame size={16} style={{ color: 'var(--text-muted)' }} />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--danger)' }}>Critical</span>
          </div>
          <p className="text-3xl font-black" style={{ color: 'var(--danger)' }}>{criticalTickets.length}</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Unresolved P1 Alerts</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="kpi-card" style={{ borderTopColor: 'var(--kpi-4)' }}>
          <div className="flex items-center justify-between mb-2">
            <ShieldAlert size={16} style={{ color: 'var(--text-muted)' }} />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--warning)' }}>Engine</span>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{autoAssign ? 'ON' : 'OFF'}</p>
            <button onClick={handleToggleAutoAssign} className="p-2 rounded-lg transition-all"
              style={{ background: autoAssign ? 'var(--priority-medium-bg)' : 'var(--bg-elevated)', color: autoAssign ? 'var(--priority-medium)' : 'var(--text-muted)' }}>
              <Settings size={16} />
            </button>
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Auto-Assignment</p>
        </motion.div>
      </motion.div>

      {/* Reassignment Requests */}
      {tickets.some(t => t.reassignment_requested) && (
        <div className="card" style={{ borderLeft: '4px solid var(--warning)' }}>
          <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--warning)' }}>
            <ShieldAlert size={16} /> Reassignment Requests
          </h3>
          <div className="flex flex-wrap gap-3">
            {tickets.filter(t => t.reassignment_requested).map(ticket => (
              <div key={ticket.id} className="p-4 rounded-xl flex items-center gap-4 min-w-[280px]" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>{ticket.title}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>From: {ticket.assigned_to_detail?.username}</p>
                  <p className="text-xs mt-1 italic" style={{ color: 'var(--warning)' }}>"{ticket.reassignment_reason}"</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleReassignment(ticket.id, 'accept')} className="p-2 rounded-lg transition-all"
                    style={{ background: 'var(--priority-normal-bg)', color: 'var(--priority-normal)' }}>
                    <CheckCircle2 size={16} />
                  </button>
                  <button onClick={() => handleReassignment(ticket.id, 'decline')} className="p-2 rounded-lg transition-all"
                    style={{ background: 'var(--priority-critical-bg)', color: 'var(--priority-critical)' }}>
                    <XCircle size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="xl:col-span-2 card"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <BarChart3 style={{ color: 'var(--primary)' }} size={18} /> Alert Trend
            </h3>
          </div>
          <div className="h-[280px] w-full">
            <Line key={theme} data={chartData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Escalation Queue */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="card"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <History style={{ color: 'var(--primary)' }} size={18} /> Unassigned Queue
            </h3>
            <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>{newTickets.length}</span>
          </div>
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {newTickets.length > 0 ? newTickets.map(ticket => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                compact
                actions={
                  <select
                    className="text-xs p-2 rounded-lg w-full"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                    onChange={e => handleManualAssign(ticket.id, e.target.value)}
                    value=""
                  >
                    <option value="">Assign to...</option>
                    {agents.filter(a => !a.is_paused).map(agent => (
                      <option key={agent.id} value={agent.id}>{agent.name || agent.username}</option>
                    ))}
                  </select>
                }
              />
            )) : (
              <div className="text-center py-8 text-sm" style={{ color: 'var(--text-muted)' }}>
                All tickets assigned âœ“
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Parked Tickets */}
      {parkedTickets.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card" 
          style={{ borderLeft: '4px solid var(--warning)' }}
        >
          <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--warning)' }}>
            <AlertTriangle size={16} /> Parked Tickets â€” Awaiting Resolution ({parkedTickets.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {parkedTickets.map(ticket => (
              <TicketCard key={ticket.id} ticket={ticket} compact />
            ))}
          </div>
        </motion.div>
      )}

      {/* Agent Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Users style={{ color: 'var(--primary)' }} size={18} /> Agent Efficiency
          </h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={14} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchAgent}
              onChange={e => setSearchAgent(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl text-sm w-56 transition-all"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
            />
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Agent</th>
                <th>Status</th>
                <th>Resolved</th>
                <th>Load</th>
                <th>Top Alert</th>
              </tr>
            </thead>
            <tbody>
              {filteredAgents.map(agent => (
                <tr key={agent.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                        style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                        {(agent.name || agent.username || 'U').substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{agent.name || agent.username}</p>
                        <p className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>ID-{agent.id}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5 text-xs font-bold" style={{ color: agent.is_paused ? 'var(--warning)' : 'var(--success)' }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: agent.is_paused ? 'var(--warning)' : 'var(--success)' }} />
                      {agent.is_paused ? 'BREAK' : 'ACTIVE'}
                    </span>
                  </td>
                  <td>
                    <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{agent.tickets_resolved}</p>
                  </td>
                  <td>
                    <div className="w-28">
                      <div className="flex justify-between text-[10px] font-bold mb-1">
                        <span style={{ color: agent.tickets_pending >= 8 ? 'var(--danger)' : 'var(--text-muted)' }}>
                          {agent.tickets_pending}/10
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
                        <div
                          className="h-full transition-all duration-500 rounded-full"
                          style={{
                            width: `${(agent.tickets_pending / 10) * 100}%`,
                            background: agent.tickets_pending >= 8 ? 'var(--danger)' : 'var(--primary)',
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="text-xs font-medium px-3 py-1 rounded-lg" style={{ color: 'var(--text-secondary)', background: 'var(--bg-elevated)', border: '1px solid var(--border-light)' }}>
                      {agent.top_alert}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreateModal && (
        <TicketCreateModal onClose={() => setShowCreateModal(false)} onCreated={fetchData} />
      )}
    </div>
  );
};

export default TeamLeadDashboard;

'use client'

import { useState } from 'react'
import {
  Users,
  Shield,
  MessageSquare,
  Settings,
  Crown,
  UserPlus,
  UserMinus,
  Bell,
  Clock,
  CheckCircle,
  XCircle,
  Activity
} from 'lucide-react'

interface Member {
  id: string
  name: string
  role: 'admin' | 'moderator' | 'member'
  joinedAt: string
  violations: number
  status: 'active' | 'muted' | 'warned'
}

interface GroupRule {
  id: string
  rule: string
  severity: 'low' | 'medium' | 'high'
  action: string
}

interface Activity {
  id: string
  type: 'join' | 'leave' | 'violation' | 'warning' | 'mute' | 'unmute'
  message: string
  timestamp: string
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'members' | 'rules' | 'activity'>('dashboard')
  const [members, setMembers] = useState<Member[]>([
    { id: '1', name: 'Rahul Kumar', role: 'admin', joinedAt: '2024-01-15', violations: 0, status: 'active' },
    { id: '2', name: 'Priya Sharma', role: 'moderator', joinedAt: '2024-02-20', violations: 0, status: 'active' },
    { id: '3', name: 'Amit Singh', role: 'member', joinedAt: '2024-03-10', violations: 1, status: 'warned' },
    { id: '4', name: 'Sneha Patel', role: 'member', joinedAt: '2024-03-25', violations: 2, status: 'muted' },
    { id: '5', name: 'Vikash Yadav', role: 'member', joinedAt: '2024-04-05', violations: 0, status: 'active' },
  ])

  const [rules, setRules] = useState<GroupRule[]>([
    { id: '1', rule: 'No spam messages', severity: 'high', action: 'Auto-mute for 24 hours' },
    { id: '2', rule: 'No offensive language', severity: 'high', action: 'Warning then kick' },
    { id: '3', rule: 'No promotional content', severity: 'medium', action: 'Delete message + warning' },
    { id: '4', rule: 'English/Hindi only', severity: 'low', action: 'Friendly reminder' },
    { id: '5', rule: 'No media after 10 PM', severity: 'medium', action: 'Auto-delete media' },
  ])

  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', type: 'join', message: 'Vikash Yadav joined the group', timestamp: '2 hours ago' },
    { id: '2', type: 'violation', message: 'Amit Singh violated "No spam messages" rule', timestamp: '5 hours ago' },
    { id: '3', type: 'mute', message: 'Sneha Patel was muted for 24 hours', timestamp: '1 day ago' },
    { id: '4', type: 'warning', message: 'Auto-warning sent to Amit Singh', timestamp: '2 days ago' },
    { id: '5', type: 'leave', message: 'Ravi Verma left the group', timestamp: '3 days ago' },
  ])

  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter(m => m.status === 'active').length,
    mutedMembers: members.filter(m => m.status === 'muted').length,
    totalViolations: members.reduce((sum, m) => sum + m.violations, 0),
  }

  const getRoleIcon = (role: string) => {
    if (role === 'admin') return <Crown className="w-4 h-4 text-yellow-500" />
    if (role === 'moderator') return <Shield className="w-4 h-4 text-blue-500" />
    return <Users className="w-4 h-4 text-gray-500" />
  }

  const getStatusColor = (status: string) => {
    if (status === 'active') return 'bg-green-100 text-green-800'
    if (status === 'muted') return 'bg-red-100 text-red-800'
    return 'bg-yellow-100 text-yellow-800'
  }

  const getSeverityColor = (severity: string) => {
    if (severity === 'high') return 'bg-red-100 text-red-800'
    if (severity === 'medium') return 'bg-yellow-100 text-yellow-800'
    return 'bg-blue-100 text-blue-800'
  }

  const getActivityIcon = (type: string) => {
    switch(type) {
      case 'join': return <UserPlus className="w-4 h-4 text-green-500" />
      case 'leave': return <UserMinus className="w-4 h-4 text-red-500" />
      case 'violation': return <XCircle className="w-4 h-4 text-red-500" />
      case 'warning': return <Bell className="w-4 h-4 text-yellow-500" />
      case 'mute': return <XCircle className="w-4 h-4 text-red-500" />
      case 'unmute': return <CheckCircle className="w-4 h-4 text-green-500" />
      default: return <Activity className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-lg">
                <MessageSquare className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">WhatsApp Guild Manager</h1>
                <p className="text-green-100 text-sm">AI-powered group management agent</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-green-700 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Agent Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-white rounded-lg shadow-md p-2 flex space-x-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'dashboard' ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Activity className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('members')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'members' ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Members</span>
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'rules' ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Shield className="w-5 h-5" />
            <span>Rules</span>
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'activity' ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Clock className="w-5 h-5" />
            <span>Activity</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Total Members</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalMembers}</p>
                  </div>
                  <Users className="w-12 h-12 text-green-500 opacity-80" />
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Active</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.activeMembers}</p>
                  </div>
                  <CheckCircle className="w-12 h-12 text-blue-500 opacity-80" />
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Muted</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.mutedMembers}</p>
                  </div>
                  <XCircle className="w-12 h-12 text-red-500 opacity-80" />
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Violations</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalViolations}</p>
                  </div>
                  <Bell className="w-12 h-12 text-yellow-500 opacity-80" />
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {activities.slice(0, 5).map(activity => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    {getActivityIcon(activity.type)}
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">{activity.message}</p>
                      <p className="text-gray-500 text-sm">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Group Members</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Violations</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {members.map(member => (
                    <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">{member.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          {getRoleIcon(member.role)}
                          <span className="text-sm text-gray-900 capitalize">{member.role}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.joinedAt}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          member.violations === 0 ? 'bg-green-100 text-green-800' :
                          member.violations === 1 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {member.violations}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(member.status)}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-green-600 hover:text-green-900 font-medium">Manage</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Group Rules & Auto-Moderation</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {rules.map(rule => (
                  <div key={rule.id} className="border border-gray-200 rounded-lg p-4 hover:border-green-500 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Shield className="w-5 h-5 text-green-600" />
                          <h3 className="text-lg font-semibold text-gray-900">{rule.rule}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getSeverityColor(rule.severity)}`}>
                            {rule.severity}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 ml-8">
                          <span className="font-medium">Auto-Action:</span> {rule.action}
                        </p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <Settings className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Activity Log</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {activities.map(activity => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="mt-1">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">{activity.message}</p>
                      <p className="text-gray-500 text-sm mt-1">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">🤖 AI Agent Features</h3>
              <ul className="text-sm text-green-100 space-y-1">
                <li>✓ Auto-detect spam and violations</li>
                <li>✓ Smart member management with role assignments</li>
                <li>✓ Automated warnings, mutes, and kicks</li>
                <li>✓ Real-time activity monitoring</li>
                <li>✓ Custom rules with AI enforcement</li>
              </ul>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-100 mb-2">Powered by AI</p>
              <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
                <p className="text-2xl font-bold">100%</p>
                <p className="text-xs text-green-100">Automated</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

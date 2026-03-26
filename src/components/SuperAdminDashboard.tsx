'use client';

import { useState, useEffect } from 'react';
import { Shield, Users, Building2, CreditCard, CheckCircle, XCircle, Clock, AlertTriangle, Upload, Edit, Trash2, Plus, LogOut, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface HQ {
  id: string;
  name: string;
  displayName: string | null;
  code: string;
  logoUrl: string | null;
  isActive: boolean;
  isApproved: boolean;
  createdAt: string;
  currentSubscription: any;
  patrolCount: number;
  campCount: number;
}

interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  features: string[];
  isActive: boolean;
}

interface SuperAdminDashboardProps {
  admin: {
    id: string;
    username: string;
    name: string;
    email: string;
  };
  onLogout: () => void;
}

export function SuperAdminDashboard({ admin, onLogout }: SuperAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'hq' | 'plans' | 'overview'>('overview');
  const [hqs, setHqs] = useState<HQ[]>([]);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewHQModal, setShowNewHQModal] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [selectedHQ, setSelectedHQ] = useState<HQ | null>(null);
  const [newHQ, setNewHQ] = useState({ name: '', displayName: '', code: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [hqRes, plansRes] = await Promise.all([
        fetch('/api/admin/hq'),
        fetch('/api/admin/subscriptions/plans')
      ]);

      if (hqRes.ok) {
        const hqData = await hqRes.json();
        setHqs(hqData.hqs);
      }

      if (plansRes.ok) {
        const plansData = await plansRes.json();
        setPlans(plansData.plans);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateHQ = async () => {
    try {
      const res = await fetch('/api/admin/hq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newHQ,
          adminId: admin.id
        })
      });

      if (res.ok) {
        setShowNewHQModal(false);
        setNewHQ({ name: '', displayName: '', code: '' });
        loadData();
      }
    } catch (error) {
      console.error('Error creating HQ:', error);
    }
  };

  const handleToggleApproval = async (hq: HQ) => {
    try {
      const res = await fetch(`/api/admin/hq/${hq.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isApproved: !hq.isApproved,
          adminId: admin.id
        })
      });

      if (res.ok) {
        loadData();
      }
    } catch (error) {
      console.error('Error updating HQ:', error);
    }
  };

  const handleToggleActive = async (hq: HQ) => {
    try {
      const res = await fetch(`/api/admin/hq/${hq.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isActive: !hq.isActive
        })
      });

      if (res.ok) {
        loadData();
      }
    } catch (error) {
      console.error('Error updating HQ:', error);
    }
  };

  const handleDeleteHQ = async (hqId: string) => {
    if (!confirm('Are you sure you want to delete this HQ? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/hq/${hqId}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        loadData();
      }
    } catch (error) {
      console.error('Error deleting HQ:', error);
    }
  };

  const handleLogoUpload = async (hqId: string, file: File) => {
    try {
      const formData = new FormData();
      formData.append('logo', file);

      const res = await fetch(`/api/admin/hq/${hqId}/logo`, {
        method: 'POST',
        body: formData
      });

      if (res.ok) {
        loadData();
      }
    } catch (error) {
      console.error('Error uploading logo:', error);
    }
  };

  const getSubscriptionStatus = (subscription: any) => {
    if (!subscription) return { status: 'none', text: 'No Subscription', color: 'slate' };

    const now = new Date();
    const endDate = new Date(subscription.endDate);
    const daysLeft = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (daysLeft <= 0) {
      return { status: 'expired', text: 'Expired', color: 'red' };
    } else if (daysLeft <= 3) {
      return { status: 'warning', text: `${daysLeft} days left`, color: 'amber' };
    } else {
      return { status: 'active', text: `${daysLeft} days left`, color: 'emerald' };
    }
  };

  const stats = {
    totalHQs: hqs.length,
    activeHQs: hqs.filter(h => h.isActive).length,
    pendingApprovals: hqs.filter(h => !h.isApproved && h.isActive).length,
    totalPatrols: hqs.reduce((sum, h) => sum + h.patrolCount, 0),
    totalCamps: hqs.reduce((sum, h) => sum + h.campCount, 0),
    activeSubscriptions: hqs.filter(h => h.currentSubscription?.isActive).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Super Admin Dashboard</h1>
              <p className="text-sm text-slate-400">Military Patrol Tracking System • Developed by Major Wahid</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-white font-semibold">{admin.name}</div>
              <div className="text-xs text-slate-400">{admin.email}</div>
            </div>
            <Button
              variant="outline"
              onClick={onLogout}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <Building2 className="w-5 h-5 text-purple-500" />
                <Badge variant="outline" className="border-slate-700 text-slate-400">Total</Badge>
              </div>
              <div className="text-2xl font-bold text-white mt-2">{stats.totalHQs}</div>
              <div className="text-xs text-slate-400">HQs Registered</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <Badge variant="outline" className="border-slate-700 text-slate-400">Active</Badge>
              </div>
              <div className="text-2xl font-bold text-white mt-2">{stats.activeHQs}</div>
              <div className="text-xs text-slate-400">Active HQs</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <Clock className="w-5 h-5 text-amber-500" />
                <Badge variant="outline" className="border-slate-700 text-slate-400">Pending</Badge>
              </div>
              <div className="text-2xl font-bold text-white mt-2">{stats.pendingApprovals}</div>
              <div className="text-xs text-slate-400">Awaiting Approval</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <Users className="w-5 h-5 text-blue-500" />
                <Badge variant="outline" className="border-slate-700 text-slate-400">Patrols</Badge>
              </div>
              <div className="text-2xl font-bold text-white mt-2">{stats.totalPatrols}</div>
              <div className="text-xs text-slate-400">Total Patrols</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <CreditCard className="w-5 h-5 text-green-500" />
                <Badge variant="outline" className="border-slate-700 text-slate-400">Subs</Badge>
              </div>
              <div className="text-2xl font-bold text-white mt-2">{stats.activeSubscriptions}</div>
              <div className="text-xs text-slate-400">Active Plans</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <Building2 className="w-5 h-5 text-orange-500" />
                <Badge variant="outline" className="border-slate-700 text-slate-400">Camps</Badge>
              </div>
              <div className="text-2xl font-bold text-white mt-2">{stats.totalCamps}</div>
              <div className="text-xs text-slate-400">Total Camps</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-slate-800 pb-4">
          <Button
            variant={activeTab === 'hq' ? 'default' : 'outline'}
            onClick={() => setActiveTab('hq')}
            className={activeTab === 'hq' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-700 text-slate-300'}
          >
            <Building2 className="w-4 h-4 mr-2" />
            HQ Management
          </Button>
          <Button
            variant={activeTab === 'plans' ? 'default' : 'outline'}
            onClick={() => setActiveTab('plans')}
            className={activeTab === 'plans' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-700 text-slate-300'}
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Subscription Plans
          </Button>
        </div>

        {/* HQ Management Tab */}
        {activeTab === 'hq' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Headquarters</h2>
              <Button
                onClick={() => setShowNewHQModal(true)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New HQ
              </Button>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="text-slate-400">Loading...</div>
              </div>
            ) : hqs.length === 0 ? (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  No HQs registered yet. Click "Add New HQ" to register the first headquarters.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {hqs.map((hq) => {
                  const subStatus = getSubscriptionStatus(hq.currentSubscription);
                  return (
                    <Card key={hq.id} className="bg-slate-900/50 border-slate-800">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            {hq.logoUrl ? (
                              <img
                                src={hq.logoUrl}
                                alt={hq.displayName || hq.name}
                                className="w-12 h-12 rounded-lg object-cover border border-slate-700"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                                <Building2 className="w-6 h-6 text-slate-500" />
                              </div>
                            )}
                            <div>
                              <CardTitle className="text-white text-base">{hq.displayName || hq.name}</CardTitle>
                              <CardDescription className="text-xs text-slate-400">
                                Code: {hq.code}
                              </CardDescription>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Badge className={`text-[10px] ${
                              hq.isApproved ? 'bg-emerald-600' : 'bg-amber-600'
                            }`}>
                              {hq.isApproved ? 'Approved' : 'Pending'}
                            </Badge>
                            <Badge className={`text-[10px] ${
                              hq.isActive ? 'bg-blue-600' : 'bg-slate-600'
                            }`}>
                              {hq.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">Subscription:</span>
                          <Badge className={`text-[10px] ${
                            subStatus.color === 'emerald' ? 'bg-emerald-600' :
                            subStatus.color === 'amber' ? 'bg-amber-600' :
                            subStatus.color === 'red' ? 'bg-red-600' :
                            'bg-slate-600'
                          }`}>
                            {subStatus.text}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-slate-800/50 p-2 rounded">
                            <div className="text-slate-400">Patrols</div>
                            <div className="text-white font-semibold">{hq.patrolCount}</div>
                          </div>
                          <div className="bg-slate-800/50 p-2 rounded">
                            <div className="text-slate-400">Camps</div>
                            <div className="text-white font-semibold">{hq.campCount}</div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <input
                            type="file"
                            accept="image/png"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleLogoUpload(hq.id, file);
                            }}
                            className="hidden"
                            id={`logo-${hq.id}`}
                          />
                          <label
                            htmlFor={`logo-${hq.id}`}
                            className="flex-1 flex items-center justify-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer bg-slate-800 hover:bg-slate-700 rounded p-2 transition-colors"
                          >
                            <Upload className="w-3 h-3" />
                            Logo
                          </label>

                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleApproval(hq)}
                            className="flex-1 h-8 text-xs border-slate-700"
                          >
                            {hq.isApproved ? 'Reject' : 'Approve'}
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleActive(hq)}
                            className="flex-1 h-8 text-xs border-slate-700"
                          >
                            {hq.isActive ? 'Disable' : 'Enable'}
                          </Button>

                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteHQ(hq.id)}
                            className="h-8 w-8 p-0"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Subscription Plans Tab */}
        {activeTab === 'plans' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white">Subscription Plans</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {plans.map((plan) => (
                <Card key={plan.id} className={`bg-slate-900/50 border ${
                  plan.price === 0 ? 'border-emerald-600' :
                  plan.price === 25 ? 'border-blue-600' :
                  plan.price === 35 ? 'border-purple-600' :
                  'border-amber-600'
                }`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white text-lg">{plan.name}</CardTitle>
                      {plan.price === 0 && (
                        <Badge className="bg-emerald-600">FREE</Badge>
                      )}
                    </div>
                    <CardDescription className="text-slate-300 text-sm">
                      {plan.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white">
                        ${plan.price}
                      </div>
                      <div className="text-xs text-slate-400">
                        / {plan.durationDays} days
                      </div>
                    </div>
                    <div className="space-y-1">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* New HQ Modal */}
      <AnimatePresence>
        {showNewHQModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <Card className="bg-slate-900 border-slate-700 max-w-md w-full">
              <CardHeader>
                <CardTitle className="text-white">Add New Headquarters</CardTitle>
                <CardDescription className="text-slate-400">
                  Register a new HQ/Agency for the patrol tracking system
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">HQ Name *</label>
                  <Input
                    placeholder="e.g., 10 Div, 65 BDE"
                    value={newHQ.name}
                    onChange={(e) => setNewHQ({ ...newHQ, name: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Display Name</label>
                  <Input
                    placeholder="User-friendly name (optional)"
                    value={newHQ.displayName}
                    onChange={(e) => setNewHQ({ ...newHQ, displayName: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Access Code *</label>
                  <Input
                    placeholder="e.g., 8993"
                    value={newHQ.code}
                    onChange={(e) => setNewHQ({ ...newHQ, code: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowNewHQModal(false);
                      setNewHQ({ name: '', displayName: '', code: '' });
                    }}
                    className="flex-1 border-slate-700 text-slate-300"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateHQ}
                    disabled={!newHQ.name || !newHQ.code}
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                  >
                    Create HQ
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Developer Contact Info */}
      <footer className="border-t border-slate-800 bg-slate-950/80 backdrop-blur-sm py-4 mt-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
            <span>Developed by Major Wahid</span>
            <span className="text-slate-700">|</span>
            <span>For payment issues: contact developer</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

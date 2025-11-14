import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Package, Truck, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';

export default function Admin() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: orders, isLoading, refetch } = trpc.orders.getAllOrders.useQuery();
  const updateStatusMutation = trpc.orders.updateOrderStatus.useMutation();

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[var(--cream)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Access Denied</h2>
            <p className="text-[var(--slate-gray)] mb-6">You don't have permission to access this page.</p>
            <Button 
              onClick={() => setLocation('/')}
              className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90"
            >
              Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleStatusUpdate = async (orderId: number, status: string) => {
    try {
      await updateStatusMutation.mutateAsync({
        orderId,
        status: status as any,
      });
      await refetch();
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'processing':
        return <Clock className="w-4 h-4" />;
      case 'shipped':
        return <Truck className="w-4 h-4" />;
      case 'delivered':
        return <Package className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--cream)] flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[var(--terracotta)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--deep-roast)]">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--cream)] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[var(--deep-roast)] font-serif">Order Management</h1>
          <p className="text-[var(--slate-gray)] mt-2">Manage and track all customer orders</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Total Orders</p>
                  <p className="text-2xl font-bold text-[var(--deep-roast)]">{orders?.length || 0}</p>
                </div>
                <Package className="w-8 h-8 text-[var(--terracotta)]" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Paid</p>
                  <p className="text-2xl font-bold text-[var(--deep-roast)]">
                    {orders?.filter(o => o.status === 'paid').length || 0}
                  </p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Processing</p>
                  <p className="text-2xl font-bold text-[var(--deep-roast)]">
                    {orders?.filter(o => o.status === 'processing').length || 0}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Shipped</p>
                  <p className="text-2xl font-bold text-[var(--deep-roast)]">
                    {orders?.filter(o => o.status === 'shipped').length || 0}
                  </p>
                </div>
                <Truck className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders && orders.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Package className="w-16 h-16 text-[var(--slate-gray)] mx-auto mb-4" />
                <p className="text-[var(--slate-gray)]">No orders yet</p>
              </CardContent>
            </Card>
          ) : (
            orders?.map((order: any) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-[var(--deep-roast)]">
                          Order #{order.orderNumber}
                        </h3>
                        <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
                          {getStatusIcon(order.status)}
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-[var(--slate-gray)]">
                        {order.customerName} • {order.customerEmail}
                      </p>
                      <p className="text-sm text-[var(--slate-gray)]">
                        {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[var(--deep-roast)]">
                        ${(order.total / 100).toFixed(2)}
                      </p>
                      <p className="text-sm text-[var(--slate-gray)]">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="border-t border-gray-200 pt-4 mb-4">
                    <div className="space-y-2">
                      {order.items.map((item: any) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-[var(--slate-gray)]">
                            {item.quantity}x {item.productName} ({item.grind}, {item.size})
                          </span>
                          <span className="text-[var(--deep-roast)] font-medium">
                            ${((item.productPrice * item.quantity) / 100).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="border-t border-gray-200 pt-4 mb-4">
                    <p className="text-sm font-medium text-[var(--deep-roast)] mb-1">Shipping Address:</p>
                    <p className="text-sm text-[var(--slate-gray)]">
                      {order.shippingFirstName} {order.shippingLastName}<br />
                      {order.shippingAddress}<br />
                      {order.shippingCity}, {order.shippingState} {order.shippingZip}
                    </p>
                  </div>

                  {/* Status Actions */}
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-sm font-medium text-[var(--deep-roast)] mb-2">Update Status:</p>
                    <div className="flex flex-wrap gap-2">
                      {['processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                        <Button
                          key={status}
                          size="sm"
                          variant={order.status === status ? 'default' : 'outline'}
                          onClick={() => handleStatusUpdate(order.id, status)}
                          disabled={order.status === status}
                          className={order.status === status ? 'bg-[var(--terracotta)]' : ''}
                        >
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

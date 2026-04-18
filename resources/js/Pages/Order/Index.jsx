import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import ButtonLink from '../../Components/ButtonLink';

export default function OrderIndex({ orders }) {
    const statusColor = (status) => {
        const colors = {
            pending: 'text-yellow-600',
            paid: 'text-blue-600',
            shipped: 'text-purple-600',
            completed: 'text-green-600',
            cancelled: 'text-red-600',
        };
        return colors[status] || 'text-gray-600';
    };

    const orderList = orders?.data || orders || [];

    if (orderList.length === 0) {
        return (
            <MainLayout>
                <div className="max-w-4xl mx-auto px-6 py-24">
                    <div className="text-center p-12 rounded-2xl bg-white/5 border border-white/10">
                        <div className="text-6xl mb-4">📦</div>
                        <h2 className="text-2xl font-bold text-white mb-2">No Orders Yet</h2>
                        <p className="text-gray-400 mb-6">You haven't placed any orders yet. Start shopping!</p>
                        <ButtonLink href="/shop" variant="primary" size="lg">
                            Shop Now
                        </ButtonLink>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="max-w-6xl mx-auto px-6 py-12 min-h-screen">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        My Orders
                    </h1>
                    <p className="text-gray-400">Track and manage your orders</p>
                </div>

                <div className="space-y-4">
                    {orderList.map(order => (
                        <div key={order.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-3">
                                        <h3 className="text-lg font-semibold text-white">Order #{order.id}</h3>
                                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${statusColor(order.status)}`}>
                                            {order.status.toUpperCase()}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-400 mb-2">
                                        {new Date(order.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        {order.items_count} {order.items_count === 1 ? 'item' : 'items'}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-bold text-green-600 mb-3">
                                        ₱{Number(order.total).toLocaleString()}
                                    </p>
                                    <Link href={`/orders/${order.id}`} className="inline-flex items-center justify-center px-6 py-2 rounded-lg font-medium text-sm bg-green-700 hover:bg-green-600 text-white border border-transparent transition-all">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
}

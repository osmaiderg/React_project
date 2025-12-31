import React from 'react'

const LogsView = () => {
    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">Room Status</h2>
            </div>
            <div class="p-6">
                <div class="mb-4">
                    <div class="flex justify-between mb-1">
                        <span class="text-sm font-medium text-gray-700">Occupied</span>
                        <span class="text-sm font-medium text-gray-700">70%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div class="bg-green-600 h-2.5 rounded-full" style="width: 70%"></div>
                    </div>
                </div>
                <div class="mb-4">
                    <div class="flex justify-between mb-1">
                        <span class="text-sm font-medium text-gray-700">Available</span>
                        <span class="text-sm font-medium text-gray-700">30%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div class="bg-blue-600 h-2.5 rounded-full" style="width: 30%"></div>
                    </div>
                </div>
                <div class="mb-4">
                    <div class="flex justify-between mb-1">
                        <span class="text-sm font-medium text-gray-700">Maintenance</span>
                        <span class="text-sm font-medium text-gray-700">5%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div class="bg-red-600 h-2.5 rounded-full" style="width: 5%"></div>
                    </div>
                </div>
                <div class="mt-6">
                    <h3 class="text-md font-medium text-gray-800 mb-3">Room Types</h3>
                    <div class="space-y-3">
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Standard</span>
                            <span class="text-sm font-medium">40 rooms</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Deluxe</span>
                            <span class="text-sm font-medium">35 rooms</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Executive</span>
                            <span class="text-sm font-medium">25 rooms</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Suite</span>
                            <span class="text-sm font-medium">20 rooms</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default LogsView

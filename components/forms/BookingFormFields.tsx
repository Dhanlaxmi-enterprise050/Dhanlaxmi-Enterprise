'use client'

import { useState } from 'react'

export default function BookingFormFields() {
  const [operatorRequired, setOperatorRequired] = useState(true)
  const minDate = new Date().toISOString().split('T')[0]

  return (
    <div className="space-y-6">
      {/* Customer Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
            Company Name
          </label>
          <input
            type="text"
            id="company"
            name="company"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="ABC Construction"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            pattern="[0-9+\s-]{10,}"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="+91-9876543210"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email (Optional)
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="john@example.com"
          />
        </div>
      </div>

      {/* Addresses */}
      <div>
        <label htmlFor="pickupAddress" className="block text-sm font-medium text-gray-700 mb-2">
          Pickup Address <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="pickupAddress"
          name="pickupAddress"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Where should we pick up the forklift?"
        />
      </div>

      <div>
        <label htmlFor="jobSiteAddress" className="block text-sm font-medium text-gray-700 mb-2">
          Job Site Address <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="jobSiteAddress"
          name="jobSiteAddress"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Where will the forklift be used?"
        />
      </div>

      {/* Date & Shift */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
            Rental Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            required
            min={minDate}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="shift" className="block text-sm font-medium text-gray-700 mb-2">
            Rental Duration <span className="text-red-500">*</span>
          </label>
          <select
            id="shift"
            name="shift"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="8-hour">8-Hour Shift</option>
            <option value="full-day">Full Day</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>

      {/* Forklift Type */}
      <div>
        <label htmlFor="forkliftType" className="block text-sm font-medium text-gray-700 mb-2">
          Forklift Type <span className="text-red-500">*</span>
        </label>
        <select
          id="forkliftType"
          name="forkliftType"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="diesel">Diesel Forklift</option>
          <option value="electric">Electric Forklift</option>
          <option value="both">Either (We'll recommend)</option>
        </select>
      </div>

      {/* Operator */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="operatorRequired"
            name="operatorRequired"
            checked={operatorRequired}
            onChange={(e) => setOperatorRequired(e.target.checked)}
            value="true"
            className="mt-1 w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
          />
          <div className="flex-1">
            <label htmlFor="operatorRequired" className="block text-sm font-medium text-gray-900 mb-1">
              Operator Required (Recommended)
            </label>
            <p className="text-sm text-gray-600">
              Our certified operators come with safety training, PPE, and experience. This ensures
              safe and efficient operations at your site.
            </p>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
          Additional Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Any special requirements or instructions..."
        />
      </div>
    </div>
  )
}


import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [availability, setAvailability] = useState({
    monday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    thursday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    friday: ['09:00', '10:00', '11:00', '14:00', '15:00']
  });

  // Mock appointment data
  const appointments = [
    {
      id: 1,
      patientName: 'John Smith',
      patientEmail: 'john@example.com',
      patientPhone: '(555) 123-4567',
      date: '2024-01-20',
      time: '10:00',
      status: 'Scheduled',
      reason: 'Regular checkup'
    },
    {
      id: 2,
      patientName: 'Sarah Johnson',
      patientEmail: 'sarah@example.com',
      patientPhone: '(555) 987-6543',
      date: '2024-01-21',
      time: '14:00',
      status: 'Scheduled',
      reason: 'Follow-up consultation'
    },
    {
      id: 3,
      patientName: 'Mike Davis',
      patientEmail: 'mike@example.com',
      patientPhone: '(555) 456-7890',
      date: '2024-01-18',
      time: '11:00',
      status: 'Completed',
      reason: 'Initial consultation'
    }
  ];

  const handleStatusChange = (appointment) => {
    setSelectedAppointment(appointment);
    setShowStatusModal(true);
  };

  const updateAppointmentStatus = (newStatus) => {
    // In a real app, this would update the backend
    alert(`Appointment status updated to: ${newStatus}`);
    setShowStatusModal(false);
    setSelectedAppointment(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-primary-600">
                Smart Health
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, Dr. Johnson!</span>
              <Link to="/" className="btn-secondary">
                Logout
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Doctor Dashboard</h1>
          <p className="text-gray-600">Manage your appointments and availability</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Scheduled</p>
                <p className="text-2xl font-bold text-gray-900">
                  {appointments.filter(apt => apt.status === 'Scheduled').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {appointments.filter(apt => apt.status === 'Completed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Today</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Patients</p>
                <p className="text-2xl font-bold text-gray-900">{appointments.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Appointments List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Appointments</h2>
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="card">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{appointment.patientName}</h3>
                      <p className="text-sm text-gray-600">{appointment.patientEmail}</p>
                      <p className="text-sm text-gray-600">{appointment.patientPhone}</p>
                      <p className="text-sm text-gray-600 mt-2">
                        {appointment.date} at {appointment.time}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Reason: {appointment.reason}
                      </p>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                      {appointment.status === 'Scheduled' && (
                        <button
                          onClick={() => handleStatusChange(appointment)}
                          className="btn-primary text-sm"
                        >
                          Update Status
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Availability Settings */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Weekly Availability</h2>
            <div className="card">
              <div className="space-y-4">
                {Object.entries(availability).map(([day, slots]) => (
                  <div key={day}>
                    <h3 className="font-medium text-gray-900 capitalize mb-2">{day}</h3>
                    <div className="flex flex-wrap gap-2">
                      {slots.map((slot) => (
                        <span
                          key={slot}
                          className="px-2 py-1 bg-primary-100 text-primary-800 text-sm rounded"
                        >
                          {slot}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-primary w-full mt-4">
                Update Availability
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Status Update Modal */}
      {showStatusModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Update Appointment Status
            </h3>
            <p className="text-gray-600 mb-4">
              Patient: {selectedAppointment.patientName}<br />
              Date: {selectedAppointment.date} at {selectedAppointment.time}
            </p>
            <div className="space-y-3">
              <button
                onClick={() => updateAppointmentStatus('In Progress')}
                className="btn-secondary w-full"
              >
                Mark as In Progress
              </button>
              <button
                onClick={() => updateAppointmentStatus('Completed')}
                className="btn-primary w-full"
              >
                Mark as Completed
              </button>
              <button
                onClick={() => updateAppointmentStatus('Cancelled')}
                className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg w-full"
              >
                Cancel Appointment
              </button>
            </div>
            <button
              onClick={() => setShowStatusModal(false)}
              className="text-gray-500 hover:text-gray-700 text-sm mt-4"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;

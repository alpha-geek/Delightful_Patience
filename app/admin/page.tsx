'use client';

import { useState, useEffect } from 'react';
import { getBookings, updateBooking, deleteBooking } from '@/lib/bookings';
import { getServiceById } from '@/lib/services';
import { employeeAPI, bookingAPI, contactAPI } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, Phone, Mail, User, Trash2, Calendar as CalendarIcon, MessageSquare, Eye } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied';
}

export default function AdminPage() {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [messageSearchTerm, setMessageSearchTerm] = useState('');
  const [messageStatusFilter, setMessageStatusFilter] = useState('all');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  
  // Employee management state
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState('');
  const [employeePositionFilter, setEmployeePositionFilter] = useState('all');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  const [employeeFormData, setEmployeeFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: 'stylist',
    specialization: '',
    commissionRate: 25.00,
    hourlyRate: 0.00,
    hireDate: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const adminPassword = 'admin123'; // In production, use proper authentication

  useEffect(() => {
    if (isAuthenticated) {
      loadBookings();
      loadContactMessages();
      loadEmployees();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    filterBookings();
  }, [bookings, searchTerm, statusFilter]);

  useEffect(() => {
    filterMessages();
  }, [contactMessages, messageSearchTerm, messageStatusFilter]);

  useEffect(() => {
    filterEmployees();
  }, [employees, employeeSearchTerm, employeePositionFilter]);

  const loadBookings = () => {
    const allBookings = getBookings();
    setBookings(allBookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const loadContactMessages = () => {
    if (typeof window !== 'undefined') {
      const messages = JSON.parse(localStorage.getItem('delightful_patience_contacts') || '[]');
      setContactMessages(messages.sort((a: ContactMessage, b: ContactMessage) => new Date(b.createdAt) - new Date(a.createdAt)));
    }
  };

  const filterBookings = () => {
    let filtered = bookings;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(booking => booking.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(booking =>
        booking.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.serviceName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBookings(filtered);
  };

  const filterMessages = () => {
    let filtered = contactMessages;

    if (messageStatusFilter !== 'all') {
      filtered = filtered.filter(message => message.status === messageStatusFilter);
    }

    if (messageSearchTerm) {
      filtered = filtered.filter(message =>
        message.name.toLowerCase().includes(messageSearchTerm.toLowerCase()) ||
        message.email.toLowerCase().includes(messageSearchTerm.toLowerCase()) ||
        message.subject.toLowerCase().includes(messageSearchTerm.toLowerCase())
      );
    }

    setFilteredMessages(filtered);
  };

  const handleStatusChange = (bookingId, newStatus) => {
    updateBooking(bookingId, { status: newStatus });
    loadBookings();
  };

  const handleDeleteBooking = (bookingId) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      deleteBooking(bookingId);
      loadBookings();
    }
  };

  const handleMessageStatusChange = (messageId: string, newStatus: 'read' | 'replied') => {
    const updatedMessages = contactMessages.map(message => 
      message.id === messageId ? { ...message, status: newStatus } : message
    );
    setContactMessages(updatedMessages);
    localStorage.setItem('delightfulpatience_contacts', JSON.stringify(updatedMessages));
  };

  const handleDeleteMessage = (messageId: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      const updatedMessages = contactMessages.filter(message => message.id !== messageId);
      setContactMessages(updatedMessages);
      localStorage.setItem('delightfulpatience_contacts', JSON.stringify(updatedMessages));
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === adminPassword) {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMessageStatusColor = (status: string) => {
    switch (status) {
      case 'unread': return 'bg-red-100 text-red-800';
      case 'read': return 'bg-blue-100 text-blue-800';
      case 'replied': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStats = () => {
    const total = bookings.length;
    const pending = bookings.filter(b => b.status === 'pending').length;
    const confirmed = bookings.filter(b => b.status === 'confirmed').length;
    const completed = bookings.filter(b => b.status === 'completed').length;
    const totalRevenue = bookings
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => {
        const service = getServiceById(b.serviceId);
        return sum + (service?.price || 0);
      }, 0);

    return { total, pending, confirmed, completed, totalRevenue };
  };

  const getMessageStats = () => {
    const total = contactMessages.length;
    const unread = contactMessages.filter(m => m.status === 'unread').length;
    const read = contactMessages.filter(m => m.status === 'read').length;
    const replied = contactMessages.filter(m => m.status === 'replied').length;

    return { total, unread, read, replied };
  };

  // Employee management functions
  const loadEmployees = async () => {
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.employees || []);
    } catch (error) {
      console.error('Failed to load employees:', error);
      // Fallback to localStorage for demo purposes
      const storedEmployees = JSON.parse(localStorage.getItem('delightful_patience_employees') || '[]');
      setEmployees(storedEmployees);
    }
  };

  const filterEmployees = () => {
    let filtered = employees;

    if (employeePositionFilter !== 'all') {
      filtered = filtered.filter(employee => employee.position === employeePositionFilter);
    }

    if (employeeSearchTerm) {
      filtered = filtered.filter(employee =>
        employee.name.toLowerCase().includes(employeeSearchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(employeeSearchTerm.toLowerCase())
      );
    }

    setFilteredEmployees(filtered);
  };

  const handleEmployeeSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await employeeAPI.create(employeeFormData);
      setEmployees([...employees, response.employee]);
      
      setEmployeeFormData({
        name: '',
        email: '',
        phone: '',
        position: 'stylist',
        specialization: '',
        commissionRate: 25.00,
        hourlyRate: 0.00,
        hireDate: new Date().toISOString().split('T')[0],
        notes: ''
      });
      setShowEmployeeForm(false);
    } catch (error) {
      console.error('Failed to create employee:', error);
      alert('Failed to create employee. Please try again.');
    }
  };

  const handleEmployeeStatusChange = async (employeeId, isActive) => {
    try {
      await employeeAPI.update(employeeId, { isActive });
      const updatedEmployees = employees.map(employee =>
        employee.id === employeeId ? { ...employee, isActive } : employee
      );
      setEmployees(updatedEmployees);
    } catch (error) {
      console.error('Failed to update employee status:', error);
      alert('Failed to update employee status. Please try again.');
    }
  };

  const handleDeleteEmployee = async (employeeId) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeAPI.delete(employeeId);
        const updatedEmployees = employees.filter(employee => employee.id !== employeeId);
        setEmployees(updatedEmployees);
      } catch (error) {
        console.error('Failed to delete employee:', error);
        alert('Failed to delete employee. Please try again.');
      }
    }
  };

  const assignEmployeeToBooking = async (bookingId, employeeId) => {
    try {
      if (employeeId) {
        await employeeAPI.assignToBooking(employeeId, bookingId);
      }
      const updatedBookings = bookings.map(booking =>
        booking.id === bookingId ? { ...booking, employeeId: employeeId || null } : booking
      );
      setBookings(updatedBookings);
    } catch (error) {
      console.error('Failed to assign employee to booking:', error);
      alert('Failed to assign employee to booking. Please try again.');
    }
  };

  const calculateEmployeeEarnings = (employeeId, month, year) => {
    const employee = employees.find(emp => emp.id === employeeId);
    if (!employee) return;

    const employeeBookings = bookings.filter(booking => 
      booking.employeeId === employeeId && 
      booking.status === 'completed' &&
      new Date(booking.date).getMonth() === month - 1 &&
      new Date(booking.date).getFullYear() === year
    );

    const totalRevenue = employeeBookings.reduce((sum, booking) => sum + booking.totalPrice, 0);
    const totalHours = employeeBookings.reduce((sum, booking) => sum + (booking.duration || 60) / 60, 0);
    const commissionEarnings = (totalRevenue * employee.commissionRate) / 100;
    const hourlyEarnings = totalHours * employee.hourlyRate;
    const totalEarnings = commissionEarnings + hourlyEarnings;

    return {
      totalBookings: employeeBookings.length,
      totalRevenue,
      totalHours,
      commissionEarnings,
      hourlyEarnings,
      totalEarnings
    };
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>Enter the admin password to access the dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Admin Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="submit" className="w-full bg-pink-700 hover:bg-pink-800">
                Login
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/">Back to Website</Link>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = getStats();
  const messageStats = getMessageStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-pink-700">
              Delightful Patience - Admin Dashboard
            </h1>
            <div className="flex gap-4">
              <Button asChild variant="outline">
                <Link href="/">View Website</Link>
              </Button>
              <Button
                onClick={() => setIsAuthenticated(false)}
                variant="outline"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="messages">Contact Messages</TabsTrigger>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-6">
            {/* Booking Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-pink-700">{stats.total}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Confirmed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">{stats.confirmed}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-pink-700">R{stats.totalRevenue}</div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Filters */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Booking Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <Input
                    placeholder="Search by name, email, or service..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1"
                  />
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Bookings</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Bookings List */}
            <div className="grid gap-6">
              {filteredBookings.map((booking) => {
                const service = getServiceById(booking.serviceId);
                return (
                  <Card key={booking.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{booking.clientName}</CardTitle>
                          <CardDescription>
                            Booking #{booking.id} - {format(new Date(booking.createdAt), 'MMM d, yyyy')}
                          </CardDescription>
                        </div>
                        <Badge className={getStatusColor(booking.status)}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <div className="flex items-center text-gray-600">
                            <User className="h-4 w-4 mr-2" />
                            <span>{booking.clientName}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Mail className="h-4 w-4 mr-2" />
                            <span>{booking.clientEmail}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Phone className="h-4 w-4 mr-2" />
                            <span>{booking.clientPhone}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center text-gray-600">
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            <span>{format(new Date(booking.date), 'MMMM d, yyyy')}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>{booking.time}</span>
                          </div>
                          <div className="text-gray-600">
                            <strong>Service:</strong> {booking.serviceName}
                          </div>
                          {service && (
                            <div className="text-gray-600">
                              <strong>Price:</strong> R{service.price}
                            </div>
                          )}
                          {booking.employeeId && booking.employeeId !== 'none' && (
                            <div className="text-gray-600">
                              <strong>Assigned to:</strong> {employees.find(emp => emp.id === booking.employeeId)?.name || 'Unknown'}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {booking.notes && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                          <strong className="text-gray-700">Notes:</strong>
                          <p className="text-gray-600 mt-1">{booking.notes}</p>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center mt-6">
                        <div className="flex gap-2">
                          <Select
                            value={booking.status}
                            onValueChange={(value) => handleStatusChange(booking.id, value)}
                          >
                            <SelectTrigger className="w-48">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                          
                          <Select
                            value={booking.employeeId || 'none'}
                            onValueChange={(value) => assignEmployeeToBooking(booking.id, value === 'none' ? null : value)}
                          >
                            <SelectTrigger className="w-48">
                              <SelectValue placeholder="Assign Employee" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">No Assignment</SelectItem>
                              {employees.filter(emp => emp.isActive).map((employee) => (
                                <SelectItem key={employee.id} value={employee.id}>
                                  {employee.name} ({employee.position.replace('_', ' ')})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteBooking(booking.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              
              {filteredBookings.length === 0 && (
                <Card>
                  <CardContent className="text-center py-12">
                    <p className="text-gray-500">No bookings found matching your criteria.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            {/* Message Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-pink-700">{messageStats.total}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Unread</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{messageStats.unread}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Read</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">{messageStats.read}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Replied</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{messageStats.replied}</div>
                </CardContent>
              </Card>
            </div>

            {/* Message Filters */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Contact Messages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <Input
                    placeholder="Search by name, email, or subject..."
                    value={messageSearchTerm}
                    onChange={(e) => setMessageSearchTerm(e.target.value)}
                    className="flex-1"
                  />
                  <Select value={messageStatusFilter} onValueChange={setMessageStatusFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Messages</SelectItem>
                      <SelectItem value="unread">Unread</SelectItem>
                      <SelectItem value="read">Read</SelectItem>
                      <SelectItem value="replied">Replied</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Messages List */}
            <div className="grid gap-6">
              {filteredMessages.map((message) => (
                <Card key={message.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{message.name}</CardTitle>
                        <CardDescription>
                          {message.subject} - {format(new Date(message.createdAt), 'MMM d, yyyy HH:mm')}
                        </CardDescription>
                      </div>
                      <Badge className={getMessageStatusColor(message.status)}>
                        {message.status.charAt(0).toUpperCase() + message.status.slice(1)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center text-gray-600">
                          <User className="h-4 w-4 mr-2" />
                          <span>{message.name}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Mail className="h-4 w-4 mr-2" />
                          <span>{message.email}</span>
                        </div>
                        {message.phone && (
                          <div className="flex items-center text-gray-600">
                            <Phone className="h-4 w-4 mr-2" />
                            <span>{message.phone}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-3">
                        <div className="text-gray-600">
                          <strong>Subject:</strong> {message.subject}
                        </div>
                        <div className="text-gray-600">
                          <strong>Date:</strong> {format(new Date(message.createdAt), 'MMMM d, yyyy')}
                        </div>
                        <div className="text-gray-600">
                          <strong>Time:</strong> {format(new Date(message.createdAt), 'HH:mm')}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <strong className="text-gray-700">Message:</strong>
                      <p className="text-gray-600 mt-1 whitespace-pre-wrap">{message.message}</p>
                    </div>
                    
                    <div className="flex justify-between items-center mt-6">
                      <div className="flex gap-2">
                        <Select
                          value={message.status}
                          onValueChange={(value) => handleMessageStatusChange(message.id, value as 'read' | 'replied')}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="unread">Unread</SelectItem>
                            <SelectItem value="read">Read</SelectItem>
                            <SelectItem value="replied">Replied</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(`mailto:${message.email}?subject=Re: ${message.subject}`, '_blank')}
                        >
                          <Mail className="h-4 w-4 mr-2" />
                          Reply
                        </Button>
                      </div>
                      
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteMessage(message.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {filteredMessages.length === 0 && (
                <Card>
                  <CardContent className="text-center py-12">
                    <p className="text-gray-500">No messages found matching your criteria.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="employees" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Employee Management</h2>
              <Button onClick={() => setShowEmployeeForm(true)}>
                Add Employee
              </Button>
            </div>

            <div className="flex gap-2 mb-6">
              <Input
                placeholder="Search employees..."
                value={employeeSearchTerm}
                onChange={(e) => setEmployeeSearchTerm(e.target.value)}
                className="w-64"
              />
              <Select value={employeePositionFilter} onValueChange={setEmployeePositionFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Positions</SelectItem>
                  <SelectItem value="stylist">Stylist</SelectItem>
                  <SelectItem value="senior_stylist">Senior Stylist</SelectItem>
                  <SelectItem value="junior_stylist">Junior Stylist</SelectItem>
                  <SelectItem value="apprentice">Apprentice</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEmployees.map((employee) => (
                <Card key={employee.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{employee.name}</h3>
                        <p className="text-sm text-gray-600">{employee.email}</p>
                        <p className="text-sm text-gray-600">{employee.phone}</p>
                      </div>
                      <Badge variant={employee.isActive ? 'default' : 'secondary'}>
                        {employee.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Position:</span>
                        <span className="text-sm font-medium capitalize">{employee.position.replace('_', ' ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Commission:</span>
                        <span className="text-sm font-medium">{employee.commissionRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Hourly Rate:</span>
                        <span className="text-sm font-medium">R{employee.hourlyRate}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEmployeeStatusChange(employee.id, !employee.isActive)}
                      >
                        {employee.isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteEmployee(employee.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredEmployees.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-gray-500">No employees found matching your criteria.</p>
                </CardContent>
              </Card>
            )}

            {showEmployeeForm && (
              <Dialog open={showEmployeeForm} onOpenChange={setShowEmployeeForm}>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Employee</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleEmployeeSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={employeeFormData.name}
                        onChange={(e) => setEmployeeFormData({...employeeFormData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={employeeFormData.email}
                        onChange={(e) => setEmployeeFormData({...employeeFormData, email: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={employeeFormData.phone}
                        onChange={(e) => setEmployeeFormData({...employeeFormData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="position">Position</Label>
                      <Select
                        value={employeeFormData.position}
                        onValueChange={(value) => setEmployeeFormData({...employeeFormData, position: value})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="stylist">Stylist</SelectItem>
                          <SelectItem value="senior_stylist">Senior Stylist</SelectItem>
                          <SelectItem value="junior_stylist">Junior Stylist</SelectItem>
                          <SelectItem value="apprentice">Apprentice</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="commissionRate">Commission Rate (%)</Label>
                      <Input
                        id="commissionRate"
                        type="number"
                        step="0.01"
                        value={employeeFormData.commissionRate}
                        onChange={(e) => setEmployeeFormData({...employeeFormData, commissionRate: parseFloat(e.target.value)})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="hourlyRate">Hourly Rate (R)</Label>
                      <Input
                        id="hourlyRate"
                        type="number"
                        step="0.01"
                        value={employeeFormData.hourlyRate}
                        onChange={(e) => setEmployeeFormData({...employeeFormData, hourlyRate: parseFloat(e.target.value)})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="specialization">Specialization</Label>
                      <Textarea
                        id="specialization"
                        value={employeeFormData.specialization}
                        onChange={(e) => setEmployeeFormData({...employeeFormData, specialization: e.target.value})}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit">Add Employee</Button>
                      <Button type="button" variant="outline" onClick={() => setShowEmployeeForm(false)}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </TabsContent>

          <TabsContent value="earnings" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Employee Earnings</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {employees.filter(emp => emp.isActive).map((employee) => {
                const currentMonth = new Date().getMonth() + 1;
                const currentYear = new Date().getFullYear();
                const earnings = calculateEmployeeEarnings(employee.id, currentMonth, currentYear);
                
                return (
                  <Card key={employee.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <h3 className="text-lg font-semibold">{employee.name}</h3>
                        <p className="text-sm text-gray-600 capitalize">{employee.position.replace('_', ' ')}</p>
                      </div>
                      
                      {earnings ? (
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Bookings:</span>
                            <span className="text-sm font-medium">{earnings.totalBookings}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Revenue:</span>
                            <span className="text-sm font-medium">R{earnings.totalRevenue.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Hours:</span>
                            <span className="text-sm font-medium">{earnings.totalHours.toFixed(1)}h</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Commission:</span>
                            <span className="text-sm font-medium">R{earnings.commissionEarnings.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Hourly:</span>
                            <span className="text-sm font-medium">R{earnings.hourlyEarnings.toFixed(2)}</span>
                          </div>
                          <div className="border-t pt-2">
                            <div className="flex justify-between">
                              <span className="font-semibold">Total:</span>
                              <span className="font-bold text-lg">R{earnings.totalEarnings.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center text-gray-500 py-4">
                          No earnings for this month
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {employees.filter(emp => emp.isActive).length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-gray-500">No active employees found.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
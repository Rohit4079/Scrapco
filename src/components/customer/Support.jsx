import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  MessageCircle, 
  HelpCircle, 
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Bot
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Badge } from '../ui/badge';

export function Support({ onNavigate, onBack }) {
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    category: '',
    description: '',
  });

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      description: '1800-SCRAP-KART',
      subtitle: 'Mon-Sun: 9 AM - 9 PM',
      action: () => alert('Calling support...'),
      color: 'emerald',
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our team',
      subtitle: 'Average response: 2 mins',
      action: () => alert('Opening live chat...'),
      color: 'indigo',
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'support@scrapkart.com',
      subtitle: 'Response within 24 hours',
      action: () => alert('Opening email client...'),
      color: 'blue',
    },
    {
      icon: Bot,
      title: 'AI Assistant',
      description: '24/7 Instant Help',
      subtitle: 'Get answers immediately',
      action: () => onNavigate('chatbot'),
      color: 'purple',
    },
  ];

  const tickets = [
    {
      id: 'TKT-1234',
      subject: 'Pickup not completed',
      status: 'open',
      date: '2024-01-22',
      lastUpdate: '2 hours ago',
    },
    {
      id: 'TKT-1189',
      subject: 'Payment issue',
      status: 'in-progress',
      date: '2024-01-20',
      lastUpdate: '1 day ago',
    },
    {
      id: 'TKT-1156',
      subject: 'App login problem',
      status: 'resolved',
      date: '2024-01-18',
      lastUpdate: '3 days ago',
    },
  ];

  const faqs = [
    {
      question: 'How do I request a pickup?',
      answer: 'Click on "Request Pickup" from the home screen, select your scrap type and quantity, choose a date and time, and confirm.',
    },
    {
      question: 'What are the current scrap prices?',
      answer: 'Check the "Scrap Rates" section for current prices. Rates are updated every 6 hours.',
    },
    {
      question: 'How is payment calculated?',
      answer: 'Payment is based on the verified weight of scrap multiplied by the current market rate for that material.',
    },
    {
      question: 'Can I track my Feriwala in real-time?',
      answer: 'Yes! Use the "Track Pickup" feature to see real-time location of your assigned Feriwala.',
    },
  ];

  const handleTicketSubmit = () => {
    if (!ticketForm.subject || !ticketForm.category || !ticketForm.description) {
      alert('Please fill all fields');
      return;
    }
    alert('Ticket submitted successfully! Our team will contact you soon.');
    setTicketForm({ subject: '', category: '', description: '' });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="h-4 w-4 text-emerald-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-amber-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-red-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved':
        return 'bg-emerald-100 text-emerald-700';
      case 'in-progress':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-red-100 text-red-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-indigo-700">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1>Help & Support</h1>
            <p className="text-indigo-100 text-sm">We're here to help</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Contact Methods */}
        <div className="grid grid-cols-2 gap-3">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <Card
                key={index}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={method.action}
              >
                <CardContent className="pt-6 text-center">
                  <div className={`bg-${method.color}-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <Icon className={`h-6 w-6 text-${method.color}-600`} />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-1">{method.title}</h3>
                  <p className="text-sm text-slate-600 mb-1">{method.description}</p>
                  <p className="text-xs text-slate-500">{method.subtitle}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Raise a Ticket */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Raise a Ticket
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={ticketForm.subject}
                onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                placeholder="Brief description of your issue"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Select
                value={ticketForm.category}
                onValueChange={(value) => setTicketForm({ ...ticketForm, category: value })}
              >
                <SelectTrigger id="category" className="mt-2">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pickup">Pickup Related</SelectItem>
                  <SelectItem value="payment">Payment Issue</SelectItem>
                  <SelectItem value="app">App/Technical</SelectItem>
                  <SelectItem value="account">Account & Profile</SelectItem>
                  <SelectItem value="pricing">Pricing Query</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={ticketForm.description}
                onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                placeholder="Provide detailed information about your issue"
                className="mt-2"
                rows={4}
              />
            </div>

            <Button
              onClick={handleTicketSubmit}
              className="w-full bg-indigo-600 hover:bg-indigo-700"
            >
              Submit Ticket
            </Button>
          </CardContent>
        </Card>

        {/* My Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>My Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-3 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-slate-800">{ticket.subject}</p>
                        {getStatusIcon(ticket.status)}
                      </div>
                      <p className="text-sm text-slate-500">Ticket ID: {ticket.id}</p>
                    </div>
                    <Badge className={getStatusColor(ticket.status)}>
                      {ticket.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Created: {ticket.date}</span>
                    <span>Updated: {ticket.lastUpdate}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* FAQs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="pb-4 border-b last:border-b-0">
                  <h3 className="font-medium text-slate-800 mb-2">{faq.question}</h3>
                  <p className="text-sm text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 border-indigo-300">
              View All FAQs
            </Button>
          </CardContent>
        </Card>

        {/* Operating Hours */}
        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-indigo-600 mt-0.5" />
            <div>
              <p className="font-medium text-indigo-900 mb-1">Support Hours</p>
              <p className="text-sm text-indigo-700">
                Phone & Chat: Monday - Sunday, 9:00 AM - 9:00 PM<br />
                AI Assistant & Tickets: Available 24/7
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

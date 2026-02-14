import React, { useState } from 'react';
import { X, Send, Mail, Phone, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useToast } from '../hooks/use-toast';

const QuoteModal = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission
    console.log('Quote request submitted:', formData);
    
    toast({
      title: "Quote Request Submitted!",
      description: "We'll get back to you within 24 hours.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
    
    onClose();
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
      <div className="bg-neutral-900 border-2 border-[#39ff14]/30 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-[#39ff14]/20">
        {/* Header */}
        <div className="sticky top-0 bg-neutral-900 border-b border-neutral-800 p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-black text-white">
              REQUEST A <span className="text-[#39ff14] neon-text">QUOTE</span>
            </h2>
            <p className="text-gray-400 text-sm mt-1">Tell us about your custom project</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-[#39ff14] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white">Full Name *</Label>
            <Input 
              id="name"
              required
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="John Doe"
              className="bg-neutral-800 border-neutral-700 text-white placeholder:text-gray-500 focus:border-[#39ff14] focus:ring-[#39ff14]"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email *
              </Label>
              <Input 
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="john@example.com"
                className="bg-neutral-800 border-neutral-700 text-white placeholder:text-gray-500 focus:border-[#39ff14] focus:ring-[#39ff14]"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-white flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </Label>
              <Input 
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="(555) 123-4567"
                className="bg-neutral-800 border-neutral-700 text-white placeholder:text-gray-500 focus:border-[#39ff14] focus:ring-[#39ff14]"
              />
            </div>
          </div>

          {/* Service Selection */}
          <div className="space-y-2">
            <Label htmlFor="service" className="text-white">Service Interested In *</Label>
            <Select value={formData.service} onValueChange={(value) => handleChange('service', value)} required>
              <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white focus:border-[#39ff14] focus:ring-[#39ff14]">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent className="bg-neutral-800 border-neutral-700 text-white">
                <SelectItem value="embroidery">Custom Embroidery</SelectItem>
                <SelectItem value="laser">Custom Laser Art</SelectItem>
                <SelectItem value="cnc">CNC Router Work (Coming Soon)</SelectItem>
                <SelectItem value="multiple">Multiple Services</SelectItem>
                <SelectItem value="other">Other / Not Sure</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Project Details *
            </Label>
            <Textarea 
              id="message"
              required
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Tell us about your project - what you want customized, quantity, timeline, any specific design ideas..."
              rows={5}
              className="bg-neutral-800 border-neutral-700 text-white placeholder:text-gray-500 focus:border-[#39ff14] focus:ring-[#39ff14] resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button 
            type="submit"
            className="w-full bg-[#39ff14] text-black hover:bg-[#2de00f] font-bold text-lg py-6 shadow-xl shadow-[#39ff14]/40 hover:shadow-[#39ff14]/60 transition-all group"
          >
            <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
            Send Quote Request
          </Button>

          <p className="text-gray-500 text-sm text-center">
            We typically respond within 24 hours
          </p>
        </form>
      </div>
    </div>
  );
};

export default QuoteModal;

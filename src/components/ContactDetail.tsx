import React from 'react';
import { motion } from 'framer-motion';
import { X, Phone, Mail, User, Users, ToggleLeft, ToggleRight } from 'lucide-react';
import { useContacts } from '../contexts/ContactsContext';

const ContactDetail: React.FC = () => {
  const { selectedContact, setSelectedContact, isParentView, setIsParentView, groupName } = useContacts();

  if (!selectedContact) return null;

  const getInitials = (firstname: string, lastname: string) => {
    return `${firstname.charAt(0)}${lastname.charAt(0)}`.toUpperCase();
  };

  const getParentInitials = (firstname: string) => {
    return `A${firstname.charAt(0)}`.toUpperCase();
  };

  const handleClose = () => {
    setSelectedContact(null);
    setIsParentView(false);
  };

  const currentData = isParentView ? {
    name: `AA ${selectedContact.firstname}`,
    phone: selectedContact.parentPhoneNumber,
    email: selectedContact.parentEmail,
    initials: getParentInitials(selectedContact.firstname)
  } : {
    name: `${selectedContact.firstname} ${selectedContact.lastname} | ${groupName}`,
    phone: selectedContact.phoneNumber,
    email: selectedContact.username,
    avatarUrl: selectedContact.profilePhotoUrl ? selectedContact.profilePhotoUrl : null,
    initials: getInitials(selectedContact.firstname, selectedContact.lastname)
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold text-gray-900">Контакт</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Avatar and Name */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg overflow-hidden">
            {currentData.avatarUrl ? (
              <img
                src={currentData.avatarUrl}
                alt={currentData.name}
                className="w-full h-full object-cover"
              />
            ) : (
              currentData.initials
            )}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {currentData.name}
          </h3>
        </div>

        {/* Toggle Switch */}
        <div className="flex items-center justify-center gap-4 mb-8 p-4 bg-gray-50 rounded-2xl">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-gray-600" />
            <span className={`text-sm font-medium ${!isParentView ? 'text-blue-600' : 'text-gray-600'}`}>
              Студент
            </span>
          </div>
          
          <button
            onClick={() => setIsParentView(!isParentView)}
            className="p-1"
          >
            {isParentView ? (
              <ToggleRight className="w-8 h-8 text-blue-600" />
            ) : (
              <ToggleLeft className="w-8 h-8 text-gray-400" />
            )}
          </button>
          
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-600" />
            <span className={`text-sm font-medium ${isParentView ? 'text-blue-600' : 'text-gray-600'}`}>
              Родитель
            </span>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          {/* Phone */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Phone className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                Телефон
              </div>
              <div className="text-gray-900 font-medium">
                {currentData.phone}
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                Email
              </div>
              <div className="text-gray-900 font-medium break-all">
                {currentData.email}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={() => window.open(`tel:${currentData.phone}`)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium"
          >
            <Phone className="w-4 h-4" />
            Позвонить
          </button>
          <button
            onClick={() => window.open(`mailto:${currentData.email}`)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
          >
            <Mail className="w-4 h-4" />
            Написать
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ContactDetail;
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, User } from 'lucide-react';
import { ContactData, useContacts } from '../contexts/ContactsContext';

interface ContactCardProps {
  contact: ContactData;
  index: number;
}

const ContactCard: React.FC<ContactCardProps> = ({ contact, index }) => {
  const { setSelectedContact, setIsParentView } = useContacts();

  const handleClick = () => {
    setSelectedContact(contact);
    setIsParentView(false);
  };

  const getInitials = (firstname: string, lastname: string) => {
    return `${firstname.charAt(0)}${lastname.charAt(0)}`.toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Avatar */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-sm overflow-hidden">
          {contact.profilePhotoUrl ? (
            <img
              src={contact.profilePhotoUrl}
              alt={`${contact.firstname} ${contact.lastname}`}
              className="w-full h-full object-cover"
            />
          ) : (
            getInitials(contact.firstname, contact.lastname)
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
            {contact.firstname} {contact.lastname}
          </h3>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-gray-600">
          <Phone className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm truncate">{contact.phoneNumber}</span>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <Mail className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm truncate">{contact.username}</span>
        </div>
      </div>

      {/* Hover Indicator */}
      <div className="mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-2 text-blue-600 text-sm font-medium">
          <User className="w-4 h-4" />
          Нажмите для подробностей
        </div>
      </div>
    </motion.div>
  );
};

export default ContactCard;
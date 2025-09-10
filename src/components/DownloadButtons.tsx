import React from 'react';
import { motion } from 'framer-motion';
import { Download, Users, UserCheck } from 'lucide-react';
import { useContacts } from '../contexts/ContactsContext';

const DownloadButtons: React.FC = () => {
  const { contacts, groupName } = useContacts();

  // Generate VCF content
  const generateVCF = (contacts: any[], isParents: boolean = false): string => {
    return contacts.map(contact => {
      const displayName = isParents 
        ? `AA ${contact.firstname}${groupName ? ` | ${groupName}` : ''}`
        : `${contact.firstname} ${contact.lastname}${groupName ? ` | ${groupName}` : ''}`;
      
      const phone = isParents ? contact.parentPhoneNumber : contact.phoneNumber;
      const email = isParents ? contact.parentEmail : contact.username;

      return `BEGIN:VCARD
VERSION:3.0
FN:${displayName}
TEL:${phone}
EMAIL:${email}
END:VCARD`;
    }).join('\n\n');
  };

  // Download VCF file
  const downloadVCF = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadStudents = () => {
    const vcfContent = generateVCF(contacts, false);
    const filename = `contacts_students${groupName ? `|${groupName}` : ''}.vcf`;
    downloadVCF(vcfContent, filename);
  };

  const handleDownloadParents = () => {
    const vcfContent = generateVCF(contacts, true);
    const filename = `contacts_parents${groupName ? `|${groupName}` : ''}.vcf`;
    downloadVCF(vcfContent, filename);
  };

  if (contacts.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
    >
      <h3 className="text-xl font-bold text-gray-900 mb-6">Скачать контакты</h3>
      
      <div className="grid md:grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownloadStudents}
          className="flex items-center justify-center gap-3 px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-sm font-medium"
        >
          <UserCheck className="w-5 h-5" />
          Контакты студентов
          <Download className="w-4 h-4" />
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownloadParents}
          className="flex items-center justify-center gap-3 px-6 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all shadow-sm font-medium"
        >
          <Users className="w-5 h-5" />
          Контакты родителей
          <Download className="w-4 h-4" />
        </motion.button>
      </div>
      
      <div className="mt-6 p-4 bg-gray-50 rounded-xl">
        <div className="text-sm text-gray-600">
          <p className="font-medium mb-2">Файлы будут сохранены в формате:</p>
          <ul className="space-y-1 text-xs">
            <li>• contacts_students{groupName && `|${groupName}`}.vcf</li>
            <li>• contacts_parents{groupName && `|${groupName}`}.vcf</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default DownloadButtons;